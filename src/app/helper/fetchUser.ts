import type { User } from "../types/user";
export async function fetchUser(
  userId: string | number,
  signal?: AbortSignal
): Promise<User[]> {
  const res = await fetch(
    `http://localhost:8800/api/users/find/${encodeURIComponent(
      String(userId)
    )}`,
    { credentials: "include", signal }
  );
  if (!res.ok) throw new Error("Failed to fetch user");
  return res.json();
}
