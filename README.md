# Social Media Agent

AI-powered content generation and posting agent for Instagram and YouTube.

## Features

- **AI Content Generation**: Uses Claude AI to generate engaging content
- **Multi-Platform Support**: Creates optimized content for both Instagram and YouTube
- **Instagram Posts**: Generates captions with hashtags and emojis
- **YouTube Videos**: Creates titles, descriptions with timestamps, and tags
- **Modern UI**: Beautiful, responsive interface with dark mode support
- **One-Click Posting**: Queue and post content directly (with API setup)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
- `ANTHROPIC_API_KEY`: Required for AI content generation
- `INSTAGRAM_ACCESS_TOKEN`: Optional for Instagram posting
- `YOUTUBE_API_KEY`: Optional for YouTube posting

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deploy to Vercel:
```bash
vercel deploy --prod
```

## Tech Stack

- Next.js 14 with TypeScript
- Tailwind CSS
- Anthropic Claude API
- Vercel

## License

MIT
