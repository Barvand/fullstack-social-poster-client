// Implement actual stats for posts and users
function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-neutral-200 p-4 text-center">
      <div className="text-2xl font-bold text-neutral-900">{value}</div>
      <div className="text-xs uppercase tracking-wide text-neutral-500">
        {label}
      </div>
    </div>
  );
}

export default Stat;
