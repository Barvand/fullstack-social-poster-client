"use client";

import Image from "next/image";
import moment from "moment";
import type { Post } from "@/app/types/Post";
import { useState } from "react";
import Comments from "../comments/Comments";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { fetchLikes } from "../../helper/fetchLikes";
import type { Like } from "@/app/types/like";
import { useAuth } from "@/app/context/useAuth";

export default function PostCard({ data }: { data: Post }) {
  const [commentOpen, setCommentOpen] = useState(false);

  const { currentUser } = useAuth();

  const qc = useQueryClient();

  // GET likes (array of userIds)
  const {
    data: likeIds = [],
    isPending,
    isFetching,
    isError,
    error,
  } = useQuery<Like[], Error>({
    queryKey: ["likes", data.id],
    queryFn: ({ signal }) => fetchLikes(data.id, signal),
    enabled: !!data.id,
    staleTime: 30_000,
    placeholderData: [],
  });

  // is this user in the list?
  const liked =
    !!currentUser &&
    likeIds.some((id) => String(id) === String(currentUser.id));

  // click handler with optimistic update
  const toggleLike = useMutation({
    mutationFn: async () => {
      const method = liked ? "DELETE" : "POST";
      const url = liked
        ? `http://localhost:8800/api/likes?postId=${data.id}`
        : `http://localhost:8800/api/likes`;
      const res = await fetch(url, {
        method,
        credentials: "include",
        headers:
          method === "POST"
            ? { "Content-Type": "application/json" }
            : undefined,
        body:
          method === "POST" ? JSON.stringify({ postId: data.id }) : undefined,
      });
      if (!res.ok) throw new Error(await res.text());
      return true;
    },
    onMutate: async () => {
      if (!currentUser) return;
      await qc.cancelQueries({ queryKey: ["likes", data.id] });
      const prev = qc.getQueryData<Like[]>(["likes", data.id]) ?? [];
      const uid = String(currentUser.id);
      const next = liked
        ? prev.filter((id) => String(id) !== uid) // optimistic UNLIKE
        : [...prev, currentUser.id]; // optimistic LIKE
      qc.setQueryData<Like[]>(["likes", data.id], next);
      return { prev };
    },
    onError: (_e, _v, ctx) => {
      if (ctx?.prev) qc.setQueryData(["likes", data.id], ctx.prev); // rollback
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ["likes", data.id] }); // resync
    },
  });

  return (
    <ul className="space-y-6 w-full text-black my-4">
      <li
        key={data.id}
        className="bg-white dark:bg-gray-800 rounded-lg shadow p-4"
      >
        {/* Header */}
        <div className="flex items-center space-x-3 mb-3">
          <Image
            width={200}
            height={200}
            src={data.profilePicture ?? "/default-avatar.png"}
            alt={data.name ?? "User"}
            className="w-10 h-10 rounded-full"
          />
          <div>
            <p className="font-semibold text-black">
              {data.name ?? "Anonymous"}
            </p>
            <p className="text-xs text-gray-500">
              {moment(data.createdAt).fromNow()}
            </p>
          </div>
        </div>

        {/* Content */}
        <p className="mb-3">{data.description}</p>

        {data.img && (
          <Image
            height={300}
            width={300}
            src={data.img}
            alt="Post image"
            className="rounded-lg max-h-96 object-cover w-full mb-3"
          />
        )}

        {/* Footer (actions) */}
        <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center gap-1">
            <button
              onClick={() => currentUser && toggleLike.mutate()}
              aria-pressed={liked}
              disabled={toggleLike.isPending}
              className="flex items-center gap-1"
            >
              {liked ? (
                <FaHeart
                  className={
                    toggleLike.isPending
                      ? "opacity-70 text-red-500"
                      : "text-red-500"
                  }
                />
              ) : (
                <FaRegHeart className={isFetching ? "opacity-70" : ""} />
              )}

              {isPending ? (
                <span className="inline-block h-4 w-10 rounded bg-gray-200 animate-pulse" />
              ) : (
                <span>{likeIds.length} Likes</span>
              )}
            </button>
          </div>

          {isError && (
            <p className="mt-1 text-xs text-red-600">
              Couldn’t load likes{error?.message ? `: ${error.message}` : ""}
            </p>
          )}
          <button
            onClick={() => setCommentOpen((v) => !v)}
            className="hover:text-blue-500"
          >
            💬 Comments ({data.commentCount ?? 0})
          </button>
          <button className="hover:text-blue-500">↪ Share</button>
        </div>
        {commentOpen && <Comments postId={data.id} />}
      </li>
    </ul>
  );
}
