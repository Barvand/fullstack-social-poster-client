// app/helper/createComment.ts
export type CreateCommentInput = {
  postId: string | number;
  description: string;
};

export default async function createComment(input: CreateCommentInput) {
  const res = await fetch("http://localhost:8800/api/comments", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input), // includes postId + description
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`POST /api/comments failed (${res.status}): ${text}`);
  }
  return res.json();
}
