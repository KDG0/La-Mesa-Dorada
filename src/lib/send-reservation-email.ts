import { Resend } from "resend";

export interface ReservationInput {
  name: string;
  party_size: number;
  date: string;
  time: string;
  special_requests?: string;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function sendReservationEmail(
  input: ReservationInput
): Promise<{ success: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const restaurantEmail = process.env.RESTAURANT_EMAIL;
  const fromEmail =
    process.env.FROM_EMAIL || "La Mesa Dorada <onboarding@resend.dev>";

  if (!apiKey || !restaurantEmail) {
    return {
      success: false,
      error: "Email configuration is missing (RESEND_API_KEY or RESTAURANT_EMAIL)",
    };
  }

  const resend = new Resend(apiKey);

  const html = `
    <h2>New Reservation Request</h2>
    <table style="border-collapse: collapse; width: 100%; max-width: 400px;">
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Name</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(input.name)}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Party Size</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${input.party_size}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Date</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(input.date)}</td>
      </tr>
      <tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Time</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(input.time)}</td>
      </tr>
      ${
        input.special_requests
          ? `<tr>
        <td style="padding: 8px; border: 1px solid #ddd; font-weight: bold;">Special Requests</td>
        <td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(input.special_requests)}</td>
      </tr>`
          : ""
      }
    </table>
  `;

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: restaurantEmail,
      subject: `New Reservation: ${escapeHtml(input.name)} — Party of ${input.party_size} on ${escapeHtml(input.date)}`,
      html,
    });

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown email error";
    return { success: false, error: message };
  }
}
