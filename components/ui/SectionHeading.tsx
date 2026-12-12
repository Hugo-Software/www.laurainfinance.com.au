interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionHeading({ children, className = '' }: SectionHeadingProps) {
  return (
    <h2
      className={`m-0 font-serif font-normal text-[clamp(34px,4vw,52px)] leading-[1.08] ${className}`}
    >
      {children}
    </h2>
  );
}
