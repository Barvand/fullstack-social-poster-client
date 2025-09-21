"use client";
import { useQuery } from "@tanstack/react-query";
import PostCard from "./PostCards";
import type { Post } from "@/app/types/Post";
import { fetchPosts } from "@/app/helper/FetchPosts";

export default function Posts() {
  const { isPending, isError, error, data } = useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    staleTime: 30_000,
  });

  if (isPending) return <span>Loading...</span>;
  if (isError) return <span>Error: {(error as Error).message}</span>;

  return (
    <div className="">
      {error
        ? "Something went wrong!"
        : isPending
        ? "loading"
        : data!.map((post) => <PostCard data={post} key={post.id} />)}
    </div>
  );
}
