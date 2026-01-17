import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();
    const { text, apiKey } = body;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Missing API key" },
        { status: 400 }
      );
    }

    if (!text || text.trim().length === 0) {
      return NextResponse.json(
        { error: "Missing text to summarize" },
        { status: 400 }
      );
    }

    //  Detect provider
    const isGroq = apiKey.startsWith("gsk_");

    const url = isGroq
      ? "https://api.groq.com/openai/v1/chat/completions"
      : "https://api.openai.com/v1/chat/completions";

    const model = isGroq
      ? "llama-3.1-8b-instant" //  supported Groq model
      : "gpt-3.5-turbo";

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "You are an assistant that summarizes text into at most 3 short lines.",
          },
          {
            role: "user",
            content: text,
          },
        ],
        temperature: 0.4,
        max_tokens: 150,
      }),
    });

    const data = await response.json();

    //  Provider error
    if (!response.ok) {
      console.error("AI provider error:", data);
      return NextResponse.json(
        {
          summary:
            "The AI provider returned an error. Please verify your API key and try again.",
        },
        { status: 400 }
      );
    }

    //  Correct parsing (Groq + OpenAI compatible)
    const summary =
      data.choices?.[0]?.message?.content ||
      data.choices?.[0]?.text ||
      null;

    if (!summary) {
      return NextResponse.json(
        { summary: "No summary returned." },
        { status: 200 }
      );
    }

    return NextResponse.json({ summary });
  } catch (error) {
    console.error("Unexpected error:", error);
    return NextResponse.json(
      { summary: "Unexpected server error." },
      { status: 500 }
    );
  }
}
