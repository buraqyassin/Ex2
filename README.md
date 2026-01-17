# Ex2 – YUV.AI Trends (MVP)

A minimal AI/ML news aggregator built as an MVP using Next.js.
The application aggregates trending AI projects from GitHub and Hugging Face,
summarizes content using an LLM, and presents results in a clean Apple-inspired UI.

---

## Live Demo
 https://<YOUR-VERCEL-URL>.vercel.app

---

## Tech Stack

- **Framework:** Next.js (App Router)
- **Frontend:** React (Functional Components)
- **Backend:** Next.js API Routes (Serverless Functions)
- **Styling:** Vanilla CSS (CSS Modules only)
- **AI Providers:** OpenAI / Groq / Anthropic
- **Storage:** LocalStorage (client-side API key)
- **Deployment:** Vercel

No external UI libraries were used (no Tailwind, no Bootstrap).

---

## Product Description

The system displays weekly AI/ML trends by aggregating popular projects from:
- **GitHub** – Trending repositories related to AI
- **Hugging Face** – Trending models by popularity (likes)

Each item is displayed as a card and can be summarized using an AI model.
The UI follows a minimal Apple-inspired design.

---

## Architecture Overview

Browser
↓
Next.js Frontend (React)
↓
API Routes (Serverless)
├── /api/trending → GitHub API
├── /api/hf-trending → Hugging Face API
└── /api/summarize → LLM API


All external API calls are executed on the server side using Next.js Route Handlers,
ensuring API keys are never exposed to the client.


---

## API Endpoints

### `GET /api/trending`
Fetches GitHub repositories created in the last 24 hours under AI-related topics.

**Note on 24h trending limitation:**  
GitHub API does not provide a metric for "stars gained in the last 24 hours".
Therefore, the MVP uses a proxy approach:
- repositories **created within the last 24 hours**
- sorted by total number of stars

This approach preserves the spirit of the requirement while respecting API limitations.

Caching: in-memory cache with TTL = 5 minutes.

---

**GitHub Authentication Fallback:**  
GitHub Search API may occasionally reject authenticated requests (401) due to
rate limiting or heuristic restrictions, even with a valid token.

To ensure system stability in MVP scope, the backend implements:
- primary request with authentication token
- automatic fallback to unauthenticated request if needed
- server-side caching (5 minutes) to minimize request volume

In a production system, OAuth or GitHub Apps would be used instead.


### `GET /api/hf-trending`
Fetches trending Hugging Face models sorted by number of likes.

Caching: in-memory cache with TTL = 5 minutes.

---

### `POST /api/summarize`

Summarizes text using an LLM and returns a short summary of up to 3 lines.

**Request body:**
```json
{
  "text": "Text to summarize",
  "apiKey": "USER_API_KEY"
}

Response:

json
{
  "summary": "Short AI-generated summary"
}
Notes:

The API key is provided by the user and stored only in LocalStorage.

No AI API keys are stored or persisted on the server.

The summarization endpoint is stateless and processes the request on demand.
---

## Local Setup

Clone the repository:
```bash
git clone https://github.com/<your-username>/Ex2.git
cd Ex2
npm install
npm run dev
http://localhost:3000


## Copilot / AI Skills

The project includes a `.github/skills/` directory inspired by Copilot Skills.
This directory is intended to contain Markdown-based instructions that guide AI tools
during development.

Example use cases:
- Enforcing Apple-inspired CSS guidelines
- Maintaining functional React component patterns
- Preserving server/client separation in Next.js

This approach improves consistency and code quality when using AI-assisted development tools.
