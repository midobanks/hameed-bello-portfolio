export function LocationBadge() {
  return (
    <span className="inline-flex items-center gap-3 rounded-[10000px] border border-cloud bg-snow px-5 py-2.5">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-5 w-5 text-steel"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <ellipse cx="12" cy="12" rx="4" ry="10" />
        <path d="M2 12 h20" />
      </svg>
      <span className="text-[14px] text-graphite">
        Located in Hannover, Germany
      </span>
    </span>
  );
}
