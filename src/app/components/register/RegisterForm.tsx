"use client";
import { useState } from "react";
import RegisterUser from "@/app/helper/RegisterUser";

export default function RegisterForm() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    name: "",
  });
  const [submit, setSubmit] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmit("Submitting...");
    setError(null); // clear old error
    try {
      const response = await RegisterUser({ ...form });
      setSuccess(response);
      return response;
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmit(null); // reset button state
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
        className="p-4 rounded max-w-4xl mx-auto mt-10 border border-gray-500"
      >
        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          className={`mb-2 border-b ${borderColor} p-2`}
          required
        />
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
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={`mb-2 border-b ${borderColor} p-2`}
          required
        />
        <button
          className="btn bg-green-600 text-black w-fit"
          type="submit"
          disabled={submit === "Submitting..."}
        >
          {submit === "Submitting..." ? "Submitting..." : "Create account"}
        </button>
      </form>
    </>
  );
}
