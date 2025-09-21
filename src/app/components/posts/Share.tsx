"use client";
import { useAuth } from "@/app/context/useAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import ShareForm from "./ShareForm";
import type { NewPost } from "@/app/types/newPost";
import createPost from "@/app/helper/CreatePost";

export default function Share() {
  const { currentUser } = useAuth(); // if your API needs user info, include it server-side from the token
  const [form, setForm] = useState<NewPost>({ description: "", image: "" });
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createPost,
    onMutate: async (newPost) => {
      setError(null);
      setSuccess(null);
      // Optional: optimistic updates:
      await queryClient.cancelQueries({ queryKey: ["posts"] });
      const prev = queryClient.getQueryData<any>(["posts"]);
      // If you keep posts as an array, prepend a temporary item:
      // queryClient.setQueryData(["posts"], (old: any) => [ { ...newPost, id: "temp-"+Date.now(), userId: currentUser?.id }, ...(old || []) ]);
      return { prev };
    },
    onSuccess: () => {
      setSuccess("Post published!");
      setForm({ description: "", image: "" });
    },
    onError: (err: any, _vars, context) => {
      setError(err?.message ?? "Something went wrong");
      // Optional: rollback optimistic update
      if (context?.prev) queryClient.setQueryData(["posts"], context.prev);
    },
    onSettled: () => {
      // Make sure the feed refetches
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate(form);
  };

  const borderColor = `border-gray-500`;

  return (
    <ShareForm
      onSubmit={onSubmit}
      currentUser={currentUser}
      borderColor={borderColor}
      form={form}
      setForm={setForm}
      mutation={mutation}
      error={error}
      success={success}
    />
  );
}
