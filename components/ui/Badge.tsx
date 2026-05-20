interface Props {
  variant: 'kr' | 'us' | 'warn';
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ variant, children, className = '' }: Props) {
  return (
    <span className={`lf-badge ${variant} ${className}`}>{children}</span>
  );
}
