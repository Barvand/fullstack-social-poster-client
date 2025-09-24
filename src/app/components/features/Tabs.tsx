function TabBar({ tabs }: { tabs: string[] }) {
  return (
    <div className="flex gap-2 overflow-x-auto">
      {tabs.map((t) => (
        <button
          key={t}
          className="rounded-xl bg-neutral-100 px-3 py-1.5 text-sm font-medium text-neutral-700 ring-1 ring-transparent hover:bg-neutral-200 focus:outline-none focus:ring-neutral-300"
        >
          {t}
        </button>
      ))}
    </div>
  );
}

export default TabBar;
