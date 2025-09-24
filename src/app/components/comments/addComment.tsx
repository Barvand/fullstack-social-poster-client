import { useAuth } from "@/app/context/useAuth";
import { useState } from "react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import createComment from "@/app/helper/createComment";
import CommentForm from "./CommentForm";

export default function AddComment({ postId }: { postId: string | number }) {
  const { currentUser } = useAuth();
  const [form, setForm] = useState({ description: "" });
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createComment,
    onMutate: async (newComment) => {
      setError(null);
      setSuccess(null);
      await queryClient.cancelQueries({ queryKey: ["comments", postId] });
      const prev = queryClient.getQueryData(["comments", postId]);
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      setError("Something went wrong");
      if (ctx?.prev) queryClient.setQueryData(["comments", postId], ctx.prev);
    },
    onSuccess: () => {
      setSuccess("Comment posted!");
      setForm({ description: "" });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", postId] }); // match the list key
    },
  });

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.description.trim()) return;
    // ✅ include postId in the body
    mutation.mutate({ postId, description: form.description.trim() });
  };

  return (
    <CommentForm
      onSubmit={onSubmit}
      currentUser={currentUser}
      borderColor="border-gray-500"
      form={form}
      setForm={setForm}
      mutation={mutation}
      error={error}
      success={success}
    />
  );
}
