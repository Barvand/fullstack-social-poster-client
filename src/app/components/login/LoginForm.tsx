"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/context/useAuth";

export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [submit, setSubmit] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const router = useRouter();

  const { login } = useAuth();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmit("Submitting...");
    setError(null);
    setSuccess(null);
    try {
      await login(form); // login sets user in context
      setSuccess("Logged in successfully"); // 👈 string, safe to render
      router.replace("/profile");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Login failed");
      }
    } finally {
      setSubmit(null);
    }
  }

  const borderColor = `border-gray-500`;

  return (
    <>
      {error && (
        <p className="border border-red-500 py-2 px-3 bg-red-200 text-red-800 mb-4">
          {error}
        </p>
      )}
      {success && (
        <p className="border border-green-500 py-2 px-3 bg-green-200 text-green-800 mb-4">
          {success}
        </p>
      )}

      <form
        onSubmit={onSubmit}
        style={{ display: "grid", gap: 12 }}
        className="p-4 rounded max-w-xl mx-auto mt-10 border border-gray-500"
      >
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={`mb-2 border-b ${borderColor} p-2`}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className={`mb-2 border-b ${borderColor} p-2`}
          required
        />
        <button className="btn bg-green-600 text-black w-fit" type="submit">
          {submit ?? "Login"}
        </button>
      </form>
    </>
  );
}
