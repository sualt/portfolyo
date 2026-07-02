export default function StatusPill({ status }) {
  const map = {
    live: { label: "canlı", dot: "bg-signal" },
    repo: { label: "repo", dot: "bg-amber" },
    "case-study": { label: "vaka analizi", dot: "bg-muted" },
  };
  const { label, dot } = map[status] ?? map.repo;

  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {label}
    </span>
  );
}