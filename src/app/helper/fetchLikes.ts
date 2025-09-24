import type { Like } from "../types/like";
export async function fetchLikes(
  postId: string | number,
  signal?: AbortSignal
): Promise<Like[]> {
  const res = await fetch(
    `http://localhost:8800/api/likes?postId=${encodeURIComponent(
      String(postId)
    )}`,
    { credentials: "include", signal }
  );
  if (!res.ok) throw new Error("Failed to fetch likes");
  return res.json();
}
