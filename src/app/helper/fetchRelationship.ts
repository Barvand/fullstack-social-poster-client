export async function fetchRelationship(
  userId: string | number,
  signal?: AbortSignal
): Promise<any[]> {
  const res = await fetch(
    `http://localhost:8800/api/relationships/${encodeURIComponent(
      String(userId)
    )}`,
    {
      credentials: "include",
      signal,
    }
  );
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
}

export default fetchRelationship;
