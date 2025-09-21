import type { Post } from "../types/Post";

export async function fetchPosts(): Promise<Post[]> {
  const res = await fetch("http://localhost:8800/api/posts", {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch posts");
  const data = (await res.json()) as Post[];
  console.log(data);
  return data;
}
