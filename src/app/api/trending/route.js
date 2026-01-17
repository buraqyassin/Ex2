const GITHUB_API_URL = "https://api.github.com/search/repositories";
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

let cache = {
  timestamp: 0,
  data: null,
};

async function fetchFromGitHub(url, headers) {
  const res = await fetch(url, { headers, cache: "no-store" });
  return res;
}

export async function GET() {
  const now = Date.now();

  if (cache.data && now - cache.timestamp < CACHE_TTL) {
    return Response.json({
      source: "cache",
      items: cache.data,
    });
  }

  const since = new Date(now - 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  const query = `created:>=${since} topic:ai`;

  const url =
    `${GITHUB_API_URL}` +
    `?q=${encodeURIComponent(query)}` +
    `&sort=stars` +
    `&order=desc` +
    `&per_page=5`;

  
  const headersWithAuth = {
    Accept: "application/vnd.github+json",
    "User-Agent": "ex2-yuv-ai-trends",
    ...(process.env.GITHUB_TOKEN && {
      Authorization: `token ${process.env.GITHUB_TOKEN}`,
    }),
  };

  let response = await fetchFromGitHub(url, headersWithAuth);

  if (response.status === 401) {
    const headersNoAuth = {
      Accept: "application/vnd.github+json",
      "User-Agent": "ex2-yuv-ai-trends",
    };
    response = await fetchFromGitHub(url, headersNoAuth);
  }

  if (!response.ok) {
    const errorText = await response.text();
    return Response.json(
      {
        error: "GitHub API request failed",
        status: response.status,
        details: errorText,
      },
      { status: response.status }
    );
  }

  const data = await response.json();

  const repositories = data.items.map((repo) => ({
    id: repo.id,
    name: repo.full_name,
    description: repo.description,
    stars: repo.stargazers_count,
    url: repo.html_url,
    createdAt: repo.created_at,
    updatedAt: repo.updated_at,
  }));

  cache = {
    timestamp: now,
    data: repositories,
  };

  return Response.json({
    source: "github",
    items: repositories,
  });
}
