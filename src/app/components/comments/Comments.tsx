// components/Comments.tsx
"use client";
import { useAuth } from "@/app/context/useAuth";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import moment from "moment";
import AddComment from "./addComment";

type Comment = {
  id: string | number;
  name: string;
  profilePicture?: string | null;
  description: string;
  createdAt: string | number;
};

export default function Comments({ postId }: { postId: string | number }) {
  const { currentUser } = useAuth();

  async function fetchComments(): Promise<Comment[]> {
    const res = await fetch(
      `http://localhost:8800/api/comments?postId=${postId}`,
      {
        credentials: "include",
      }
    );
    if (!res.ok) throw new Error("Failed to fetch comments");
    return res.json();
  }

  const { isPending, data = [] } = useQuery<Comment[]>({
    queryKey: ["comments", postId],
    enabled: !!postId,
    queryFn: fetchComments,
    staleTime: 30_000,
  });

  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-black/10 shrink-0">
          <Image
            src={currentUser?.profilePicture ?? "/default-avatar.png"}
            alt=""
            fill
            className="object-cover"
            sizes="32px"
          />
        </div>
        <AddComment postId={postId} />
      </div>

      {isPending
        ? "loading"
        : data.map((comment) => (
            <div
              className="comment border border-gray-300 p-3 rounded mt-2"
              key={comment.id}
            >
              <div className="flex items-start gap-3">
                <div className="relative h-10 w-10 overflow-hidden rounded-full ring-1 ring-black/10 shrink-0">
                  <Image
                    src={comment.profilePicture || "/default-avatar.png"}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="40px"
                  />
                </div>
                <div className="flex-1">
                  <div className="inline-block w-fit max-w-[80%] rounded-2xl bg-gray-200 px-3 py-2 break-words">
                    <div className="font-bold leading-tight">
                      {comment.name}
                    </div>
                    <p className="text-sm leading-relaxed">
                      {comment.description}
                    </p>
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    {moment(comment.createdAt).fromNow()}
                  </div>
                </div>
              </div>
            </div>
          ))}
    </div>
  );
}
