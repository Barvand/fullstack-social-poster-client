"use client";
import Image from "next/image";
import Link from "next/link";
import { use, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchUser } from "@/app/helper/fetchUser";
import { useAuth } from "@/app/context/useAuth";
import { fetchRelationship } from "@/app/helper/fetchRelationship";
import { makeRequest } from "../../axios.js";
import ProfileSkeleton from "@/app/components/features/ProfileSkeleton";
import ErrorState from "@/app/components/features/ErrorState";
import TabBar from "@/app/components/features/Tabs";
import Stat from "@/app/components/features/ProfileStats";
import Update from "@/app/components/update/Update";
type Props = { params: { userId: number } };

export default function ProfilePage({ params }: Props) {
  const [openUpdate, setOpenUpdate] = useState(false);
  const { userId } = use(params);

  const { currentUser } = useAuth();

  const {
    data: user,
    isLoading,
    isFetching,
    error,
  } = useQuery({
    queryKey: ["user", userId],
    queryFn: ({ signal }) => fetchUser(userId, signal),
    enabled: !!userId,
    staleTime: 30_000,
  });

  const { data: relationshipData } = useQuery({
    queryKey: ["relationshipData", userId],
    queryFn: ({ signal }) => fetchRelationship(userId, signal),
    enabled: !!userId,
    staleTime: 30_000,
  });

  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (isFollowing: boolean) => {
      if (isFollowing) {
        return makeRequest.delete(`/relationships?userId=${userId}`);
      }
      return makeRequest.post("/relationships", { userId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["user", userId]);
      queryClient.invalidateQueries(["followers", userId]); // optional extra
    },
  });

  const handleFollow = () => {
    mutation.mutate(relationshipData?.includes(currentUser.id));
  };

  if (isLoading || isFetching) return <ProfileSkeleton />;
  if (error || !user) return <ErrorState />;

  const bannerSrc =
    user.banner ??
    // fallback gradient banner
    "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 300'><defs><linearGradient id='g' x1='0' x2='1'><stop stop-color='#343131'/><stop offset='1' stop-color='#FF6700'/></linearGradient></defs><rect width='1200' height='300' fill='url(#g)'/></svg>`
      );

  const avatarSrc = user.profilePicture ?? "/default-avatar.png";

  const displayName = user.name?.trim() || user.username;
  const username = `@${user.username}`;
  const city = user.city ?? "Unknown city";

  return (
    <div className="min-h-screen bg-neutral-100">
      {/* Banner */}
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-r from-neutral-800 to-orange-500 md:h-64">
        {/* Use Image only when a real banner URL exists to avoid stretching base64 */}
        {user.banner ? (
          <Image
            src={bannerSrc}
            alt="Profile banner"
            fill
            priority
            className="object-cover"
          />
        ) : null}

        {/* Top actions (edit/share) */}
        <div className="absolute right-4 top-4 flex items-center gap-2">
          <button
            className="rounded-xl bg-black/70 px-3 py-1.5 text-sm font-medium text-white shadow hover:bg-black"
            onClick={() => {
              navigator.clipboard?.writeText(
                typeof window !== "undefined" ? window.location.href : ""
              );
            }}
          >
            Share
          </button>
        </div>
      </div>

      {/* Header card */}
      <div className="-mt-16 px-4 md:px-6">
        <div className="mx-auto max-w-5xl rounded-2xl bg-white p-4 shadow-md md:p-6">
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-end md:justify-between">
            <div className="flex items-end gap-4">
              {/* Avatar */}
              <div className="relative -mt-14 h-28 w-28 overflow-hidden rounded-2xl border-4 border-white shadow-md md:-mt-20 md:h-36 md:w-36">
                <Image
                  src={avatarSrc}
                  alt={`${displayName} avatar`}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Identity */}
              <div className="pb-1">
                <h1 className="text-2xl font-bold text-neutral-900 md:text-3xl">
                  {displayName}
                </h1>
                <p className="text-neutral-500">{username}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600 ring-1 ring-neutral-200">
                    {city}
                  </span>
                  <a
                    href={`mailto:${user.email}`}
                    className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600 ring-1 ring-neutral-200 hover:bg-neutral-50"
                  >
                    {user.email}
                  </a>
                  <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600 ring-1 ring-neutral-200">
                    ID: {user.id}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick actions */}
            <div className="flex w-full justify-start gap-2 md:w-auto md:justify-end">
              <Link
                href={`/messages/new?to=${user.username}`}
                className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-black"
              >
                Message
              </Link>
              {user.id === currentUser?.id ? (
                <button
                  className="rounded-xl bg-white/90 px-3 py-1.5 text-sm font-medium shadow hover:bg-white"
                  onClick={() => setOpenUpdate(true)}
                >
                  {" "}
                  Edit profile{" "}
                </button>
              ) : (
                <button
                  onClick={handleFollow}
                  className="rounded-xl border border-neutral-300 px-4 py-2 text-sm font-semibold hover:bg-neutral-50"
                >
                  {relationshipData?.includes(currentUser.id)
                    ? "Following"
                    : "Follow"}
                </button>
              )}
            </div>
          </div>
          {openUpdate && <Update open={setOpenUpdate} user={user} />}

          {/* Stats (placeholders—wire to your data when ready) */}
          <div className="mt-6 grid grid-cols-3 gap-3 md:gap-6">
            <Stat label="Posts" value={relationshipData?.length ?? "—"} />

            <Stat
              label="Followers"
              value={
                relationshipData?.length !== undefined
                  ? relationshipData.length
                  : "—"
              }
            />

            <Stat
              label="Following"
              value={
                relationshipData?.length !== undefined
                  ? relationshipData.length
                  : "—"
              }
            />
          </div>

          {/* Tabs */}
          <div className="mt-6">
            <TabBar tabs={["Posts", "About", "Activity"]} />
            <div className="mt-4 rounded-xl border border-neutral-200 p-4">
              <p className="text-sm text-neutral-600">
                Nothing here yet. Start by creating your first post!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
