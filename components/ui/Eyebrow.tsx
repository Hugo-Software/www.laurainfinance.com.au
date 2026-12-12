interface EyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export function Eyebrow({ children, className = '' }: EyebrowProps) {
  return (
    <div
      className={`text-[13px] uppercase tracking-[0.16em] font-bold text-brass-text mb-3.5 ${className}`}
    >
      {children}
    </div>
  );
}
