interface Props {
  icon?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}

export default function EmptyState({ icon = '📭', title, description, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 px-6 text-center">
      <span className="text-5xl">{icon}</span>
      <p className="font-bold text-[15px] text-[var(--lf-ink)]">{title}</p>
      {description && (
        <p className="text-sm text-[var(--lf-ink-soft)] font-medium">{description}</p>
      )}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
