function StatCard({ title, value, color }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:scale-[1.02]">
      <p className="text-sm text-slate-400">{title}</p>

      <h2
        className="mt-3 text-4xl font-bold"
        style={{ color }}
      >
        {value}
      </h2>
    </div>
  );
}

export default StatCard;