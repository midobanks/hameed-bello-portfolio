export function MetricBlock({
  value,
  label,
  className = "",
}: {
  value: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="text-[40px] font-semibold leading-none tracking-tight text-ink md:text-[56px]">
        {value}
      </div>
      <p className="mt-3 max-w-[220px] text-[14px] leading-[1.5] text-steel">
        {label}
      </p>
    </div>
  );
}
