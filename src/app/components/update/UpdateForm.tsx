"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { makeRequest } from "@/app/axios";
import { IoCloseSharp } from "react-icons/io5";
import { useAuth } from "@/app/context/useAuth";

type UpdatePayload = {
  name?: string;
  email?: string;
  password?: string;
  profilePicture?: string;
  banner?: string;
  city?: string;
};

export default function UpdateForm({
  open,
  user,
}: {
  open: (v: boolean) => void; // parent setter to close the modal
  user: { id: number } & Record<string, any>;
}) {
  const [form, setForm] = useState<UpdatePayload>({
    name: user?.name ?? "",
    email: user?.email ?? "",
    password: "", // leave blank if not changing
    profilePicture: user?.profilePicture ?? "",
    banner: user?.banner ?? "",
    city: user?.city ?? "",
  });

  const { currentUser } = useAuth();

  const userId = currentUser?.id;

  const [submit, setSubmit] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (payload: UpdatePayload) => {
      // sanitize: trim strings, drop empty fields, don't send empty password
      const entries = Object.entries(payload)
        .map(([k, v]) => [k, typeof v === "string" ? v.trim() : v] as const)
        .filter(([, v]) => v !== undefined && v !== null && v !== "");
      const sanitized = Object.fromEntries(entries) as UpdatePayload;
      if (!sanitized.password) delete sanitized.password;

      const res = await makeRequest.put("/users", sanitized);
      return res.data;
    },

    // optimistic update
    onMutate: async (payload) => {
      const key = ["user", userId];
      await queryClient.cancelQueries({ queryKey: key });

      const prev = queryClient.getQueryData<any>(key);

      const optimisticPatch = Object.fromEntries(
        Object.entries(payload).filter(([, v]) => v !== undefined && v !== "")
      );

      queryClient.setQueryData(key, {
        ...prev,
        ...optimisticPatch,
      });

      return { key, prev };
    },

    onError: (_err, _vars, ctx) => {
      if (ctx?.prev && ctx?.key) {
        queryClient.setQueryData(ctx.key, ctx.prev); // rollback
      }
      setError("Update failed");
    },

    onSuccess: () => {
      queryClient.invalidateQueries(["user", userId]);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["user", user.id] }); // refetch
      // If you also cache the logged-in user separately, optionally:
      // queryClient.invalidateQueries({ queryKey: ["authUser"] });
    },
  });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmit("Submitting...");
    open(false);

    try {
      await mutation.mutateAsync(form);
    } catch (e: any) {
      setError(e?.response?.data?.message ?? e?.message ?? "Update failed");
    } finally {
      setSubmit(null);
    }
  }

  const borderColor = `border-gray-500`;

  return (
    <>
      {error && (
        <p className="mb-4 bg-red-200 text-red-800 border border-red-500 py-2 px-3">
          {error}
        </p>
      )}
      {success && (
        <p className="mb-4 bg-green-200 text-green-800 border border-green-500 py-2 px-3">
          {success}
        </p>
      )}

      <form
        onSubmit={onSubmit}
        style={{ display: "grid", gap: 12 }}
        className="rounded max-w-4xl mx-auto mt-10 bg-gray-200"
      >
        <div className="flex justify-end p-2 bg-gray-700">
          <button
            type="button" // ✅ prevent accidental submit
            className="text-xl bg-red-200 border border-red-800 text-red-500 rounded-full cursor-pointer hover:bg-red-300"
            onClick={() => open(false)}
            aria-label="Close"
          >
            <IoCloseSharp className="text-2xl" />
          </button>
        </div>

        <div className="flex flex-col p-3 gap-5">
          <input
            placeholder="name"
            value={form.name ?? ""}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={`mb-2 border-b ${borderColor} p-2`}
            type="text"
          />

          <input
            placeholder="Email"
            value={form.email ?? ""}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={`mb-2 border-b ${borderColor} p-2`}
            type="email"
          />

          <input
            placeholder="Password"
            value={form.password ?? ""}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className={`mb-2 border-b ${borderColor} p-2`}
            type="password"
          />

          <input
            placeholder="profilePicture (URL)"
            value={form.profilePicture ?? ""}
            onChange={(e) =>
              setForm({ ...form, profilePicture: e.target.value })
            }
            className={`mb-2 border-b ${borderColor} p-2`}
            type="text"
          />

          <input
            placeholder="banner (URL)"
            value={form.banner ?? ""}
            onChange={(e) => setForm({ ...form, banner: e.target.value })}
            className={`mb-2 border-b ${borderColor} p-2`}
            type="text"
          />

          <input
            placeholder="city"
            value={form.city ?? ""}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            className={`mb-2 border-b ${borderColor} p-2`}
            type="text"
          />

          <button
            className="btn bg-green-600 text-black w-fit px-4 py-2 rounded"
            type="submit"
            disabled={submit === "Submitting..." || mutation.isPending}
          >
            {submit === "Submitting..." || mutation.isPending
              ? "Submitting..."
              : "Update account"}
          </button>
        </div>
      </form>
    </>
  );
}
