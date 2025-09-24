async function fetchComments(postId ) Promise<any[]> {
  const res = await fetch(
    `http://localhost:8800/api/comments?postId=${postId}`,
    {
      credentials: "include",
    }
  );
  if (!res.ok) throw new Error("Failed to fetch posts");
  const data = (await res.json()) as any[];
  return data;
}
