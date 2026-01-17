const HF_API_URL = "https://huggingface.co/api/models";
const CACHE_TTL = 5 * 60 * 1000; // 5 דקות

let cache = {
  timestamp: 0,
  data: null,
};

export async function GET() {
  const now = Date.now();

  // Cache
  if (cache.data && now - cache.timestamp < CACHE_TTL) {
    return Response.json({
      source: "cache",
      items: cache.data,
    });
  }

  // Top models by likes (proxy for trending)
  const url = `${HF_API_URL}?sort=likes&direction=-1&limit=5`;

  try {
    const response = await fetch(url, { cache: "no-store" });

    if (!response.ok) {
      const text = await response.text();
      return Response.json(
        { error: "Hugging Face request failed", details: text },
        { status: response.status }
      );
    }

    const data = await response.json();

    const items = data.map((m) => ({
      id: m.id,
      name: m.id,
      description: m.description || "No description provided.",
      likes: m.likes ?? 0,
      url: `https://huggingface.co/${m.id}`,
      updatedAt: m.lastModified,
    }));

    cache = { timestamp: now, data: items };

    return Response.json({
      source: "huggingface",
      items,
    });
  } catch (err) {
    return Response.json(
      { error: "Unexpected server error", message: err.message },
      { status: 500 }
    );
  }
}
