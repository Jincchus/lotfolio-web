interface Props { className?: string }

export default function Skeleton({ className = '' }: Props) {
  return (
    <div
      className={`animate-pulse rounded-[var(--lf-radius)] bg-[var(--color-warm-200)] ${className}`}
    />
  );
}
