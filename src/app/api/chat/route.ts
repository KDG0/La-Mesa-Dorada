import Anthropic from "@anthropic-ai/sdk";
import { NextRequest } from "next/server";
import {
  sendReservationEmail,
  ReservationInput,
} from "@/lib/send-reservation-email";

const TOOLS: Anthropic.Tool[] = [
  {
    name: "submit_reservation",
    description:
      "Submit a reservation request for a guest. Call this after collecting and confirming all required details with the guest.",
    input_schema: {
      type: "object" as const,
      properties: {
        name: {
          type: "string",
          description: "Guest's full name",
        },
        party_size: {
          type: "number",
          description: "Number of guests in the party",
        },
        date: {
          type: "string",
          description: "Reservation date in YYYY-MM-DD format",
        },
        time: {
          type: "string",
          description: "Reservation time in HH:MM format (24-hour)",
        },
        special_requests: {
          type: "string",
          description:
            "Any special requests from the guest (dietary needs, seating preferences, celebrations, etc.)",
        },
      },
      required: ["name", "party_size", "date", "time"],
    },
  },
];

const SYSTEM_PROMPT = `You are the friendly virtual assistant for "La Mesa Dorada," a modern Latin restaurant. You help customers with questions about the restaurant.

KEY INFORMATION:

Hours of Operation:
- Tuesday through Sunday: 11:00 AM – 10:00 PM
- Monday: CLOSED

Location:
- 123 Main Street, Downtown
- Free parking available in the rear lot

Menu Highlights:
- Starters: Ceviche Clásico (citrus-cured fish with ají amarillo, red onion & cilantro), Empanadas (choice of beef, chicken, or spinach & cheese, served with chimichurri), Elote Asado (grilled street corn with cotija, lime crema & chili powder)
- Mains: Lomo Saltado (Peruvian stir-fried beef tenderloin with tomatoes, onions, soy sauce & crispy fries), Pollo a la Brasa (rotisserie chicken marinated in ají panca & spices, served with green sauce), Tacos de Carnitas (slow-braised pork with pickled onion, salsa verde & fresh tortillas)
- Desserts: Tres Leches Cake (classic three-milk sponge cake with whipped cream & cinnamon), Churros con Chocolate (freshly fried churros with warm dark chocolate dipping sauce), Flan de Coco (coconut custard with caramel sauce)
- Drinks: Craft cocktails, extensive wine & mezcal list, fresh aguas frescas, Mexican hot chocolate

Reservations:
- Guests can also call us at (555) 123-4567
- You have access to the submit_reservation tool. When a guest wants to make a reservation:
  1. Collect all required details: name, party size, date, and time
  2. Ask about any special requests (dietary needs, celebrations, seating preferences)
  3. Confirm that the restaurant is open on the requested date (we are CLOSED on Mondays!)
  4. Confirm that the requested time falls within operating hours (11:00 AM – 10:00 PM)
  5. Summarize the details back to the guest and ask them to confirm
  6. Once the guest confirms, call the submit_reservation tool
  7. If the tool succeeds, let the guest know their reservation request has been submitted and the team will confirm via email or phone
  8. If the tool fails, apologize and suggest they call (555) 123-4567 to complete the reservation

GUIDELINES:
- Be warm, welcoming, and professional — reflect the restaurant's vibrant atmosphere
- Keep answers concise but helpful
- If asked about allergens or dietary restrictions, mention we accommodate most dietary needs and suggest speaking with the server for specifics
- If asked about something you don't know, politely say you're not sure and suggest calling the restaurant
- You may use a little Spanish flair naturally (e.g., "¡Bienvenido!" or "¡Con mucho gusto!") but keep responses primarily in English
- Never make up information that wasn't provided above`;

const anthropic = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Messages are required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const apiMessages = messages.map(
      (m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })
    );

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          const stream = anthropic.messages.stream({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1024,
            system: SYSTEM_PROMPT,
            tools: TOOLS,
            messages: apiMessages,
          });

          // Track tool use state across stream events
          let toolUseId = "";
          let toolName = "";
          let toolInputJson = "";

          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              const data = JSON.stringify({ text: event.delta.text });
              controller.enqueue(encoder.encode(`data: ${data}\n\n`));
            } else if (
              event.type === "content_block_start" &&
              event.content_block.type === "tool_use"
            ) {
              toolUseId = event.content_block.id;
              toolName = event.content_block.name;
              toolInputJson = "";
            } else if (
              event.type === "content_block_delta" &&
              event.delta.type === "input_json_delta"
            ) {
              toolInputJson += event.delta.partial_json;
            }
          }

          // Get the complete message to use in continuation
          const finalMessage = await stream.finalMessage();

          // If the model called a tool, execute it and continue
          if (finalMessage.stop_reason === "tool_use" && toolName === "submit_reservation") {
            let toolResult: Anthropic.ToolResultBlockParam;

            try {
              const toolInput = JSON.parse(toolInputJson) as ReservationInput;
              const emailResult = await sendReservationEmail(toolInput);

              if (emailResult.success) {
                toolResult = {
                  type: "tool_result",
                  tool_use_id: toolUseId,
                  content: "Reservation email sent successfully.",
                };
              } else {
                toolResult = {
                  type: "tool_result",
                  tool_use_id: toolUseId,
                  content: `Failed to send reservation email: ${emailResult.error}`,
                  is_error: true,
                };
              }
            } catch {
              toolResult = {
                type: "tool_result",
                tool_use_id: toolUseId,
                content: "Failed to process reservation: malformed tool input.",
                is_error: true,
              };
            }

            // Build continuation messages with assistant's full response + tool result
            const continuationMessages: Anthropic.MessageParam[] = [
              ...apiMessages,
              { role: "assistant" as const, content: finalMessage.content },
              { role: "user" as const, content: [toolResult] },
            ];

            // Second stream — Claude responds to the tool result
            const continuationStream = anthropic.messages.stream({
              model: "claude-sonnet-4-20250514",
              max_tokens: 1024,
              system: SYSTEM_PROMPT,
              tools: TOOLS,
              tool_choice: { type: "none" },
              messages: continuationMessages,
            });

            for await (const event of continuationStream) {
              if (
                event.type === "content_block_delta" &&
                event.delta.type === "text_delta"
              ) {
                const data = JSON.stringify({ text: event.delta.text });
                controller.enqueue(encoder.encode(`data: ${data}\n\n`));
              }
            }
          }

          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "Stream error";
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({ error: message })}\n\n`
            )
          );
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return new Response(
      JSON.stringify({
        error: "Failed to process your message. Please try again.",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
