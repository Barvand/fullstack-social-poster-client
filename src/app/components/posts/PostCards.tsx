import Image from "next/image";
import type { Post } from "@/app/types/Post";

function PostCard({ data }: { data: Post }) {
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
              {new Date(data.createdAt).toLocaleString()}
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
          <button className="hover:text-blue-500">👍 Like</button>
          <button className="hover:text-blue-500">💬 Comment</button>
          <button className="hover:text-blue-500">↪ Share</button>
        </div>
      </li>
    </ul>
  );
}

export default PostCard;
