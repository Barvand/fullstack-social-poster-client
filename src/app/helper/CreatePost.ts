import type { NewPost } from "../types/newPost";

async function createPost(body: NewPost) {
  const res = await fetch(`http://localhost:8800/api/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text(); // not json() to always get something
    throw new Error(`POST /api/posts failed (${res.status}): ${text}`);
  }

  return res.json();
}

export default createPost;
