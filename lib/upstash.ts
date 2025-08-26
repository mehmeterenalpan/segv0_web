export async function incrView(key: string): Promise<number> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return 0;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ commands: [["INCR", key]] }),
      cache: "no-store",
    });
    const data = await res.json();
    const n = Array.isArray(data) && data[0] && typeof data[0].result === "number" ? data[0].result : 0;
    return n;
  } catch { return 0; }
}
