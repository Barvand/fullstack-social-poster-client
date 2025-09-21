import type { RegisterPayload } from "../types/registerForm";

async function RegisterUser(payload: RegisterPayload): Promise<string> {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_BASE}/api/auth/register`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }
  );
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message);
  }

  return res.json();
}
export default RegisterUser;
