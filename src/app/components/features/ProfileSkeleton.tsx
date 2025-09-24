function ProfileSkeleton() {
  return (
    <div className="min-h-screen animate-pulse bg-neutral-100">
      <div className="h-48 w-full bg-neutral-200 md:h-64" />
      <div className="-mt-16 px-4 md:px-6">
        <div className="mx-auto max-w-5xl rounded-2xl bg-white p-6 shadow-md">
          <div className="flex gap-4">
            <div className="-mt-14 h-28 w-28 rounded-2xl bg-neutral-200 md:-mt-20 md:h-36 md:w-36" />
            <div className="mt-6 h-8 w-56 rounded bg-neutral-200" />
          </div>
          <div className="mt-6 grid grid-cols-3 gap-6">
            <div className="h-20 rounded-2xl bg-neutral-100" />
            <div className="h-20 rounded-2xl bg-neutral-100" />
            <div className="h-20 rounded-2xl bg-neutral-100" />
          </div>
          <div className="mt-6 h-10 w-64 rounded bg-neutral-100" />
          <div className="mt-4 h-32 rounded-xl border border-neutral-200 bg-neutral-50" />
        </div>
      </div>
    </div>
  );
}

export default ProfileSkeleton;
