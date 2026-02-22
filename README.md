# La Mesa Dorada

A modern restaurant website for **La Mesa Dorada**, a Latin-inspired kitchen & bar. Features an AI-powered chat assistant that helps customers with menu questions, hours, and making reservations — with email notifications sent to the restaurant owner.

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with a custom amber/gold brand palette
- **AI Chat:** [Anthropic Claude API](https://docs.anthropic.com/) (Claude Sonnet) with streaming responses and tool use
- **Email:** [Resend](https://resend.com/) for sending reservation notification emails

## Features

- Responsive dark-themed landing page with hero, menu highlights, hours/location, and reservation CTA
- Floating chat widget with real-time streaming responses and smooth animations
- AI assistant trained on restaurant info (menu, hours, location, reservation policies)
- Reservation flow: the assistant collects guest details, confirms them, then submits via tool use
- Reservation emails sent to the restaurant owner via Resend
- Standalone REST endpoint for submitting reservations (`POST /api/send-reservation`)
- Mobile-responsive design throughout

## Getting Started

### Prerequisites

- Node.js 18+
- An [Anthropic API key](https://console.anthropic.com/)
- A [Resend API key](https://resend.com/)

### Installation

```bash
git clone https://github.com/<your-username>/la-mesa-dorada.git
cd la-mesa-dorada
npm install
```

### Environment Variables

Copy the example file and fill in your keys:

```bash
cp .env.local.example .env.local
```

| Variable | Description |
|---|---|
| `ANTHROPIC_API_KEY` | Your Anthropic API key |
| `RESEND_API_KEY` | Your Resend API key |
| `RESTAURANT_EMAIL` | Email address that receives reservation notifications |
| `FROM_EMAIL` | *(Optional)* Sender address — defaults to `onboarding@resend.dev` for testing |

### Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and click the chat bubble in the bottom-right corner.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── chat/route.ts              # Streaming AI chat endpoint (Claude + tool use)
│   │   └── send-reservation/route.ts  # Standalone reservation submission endpoint
│   ├── fonts/                         # Geist font files
│   ├── globals.css                    # Tailwind base + custom scrollbar styles
│   ├── layout.tsx                     # Root layout with metadata
│   └── page.tsx                       # Landing page (hero, menu, hours, CTA)
├── components/
│   └── ChatWidget.tsx                 # Floating chat widget (client component)
└── lib/
    └── send-reservation-email.ts      # Resend email helper
```

## Chat Widget Props

The `ChatWidget` component accepts optional props for customization:

| Prop             | Type                              | Default                         |
| ---------------- | --------------------------------- | ------------------------------- |
| `brandName`      | `string`                          | `"La Mesa Dorada"`              |
| `welcomeMessage` | `string`                          | Restaurant welcome greeting     |
| `primaryColor`   | `string`                          | `"#d97706"` (amber)             |
| `position`       | `"bottom-right" \| "bottom-left"` | `"bottom-right"`                |

## License

This project is for personal/demo use.
