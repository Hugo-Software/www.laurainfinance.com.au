type Variant = 'primary-light' | 'primary-dark' | 'secondary-dark';

interface ButtonProps {
  variant?: Variant;
  href?: string;
  className?: string;
  children: React.ReactNode;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: () => void;
}

const variants: Record<Variant, string> = {
  'primary-light': 'bg-ink text-on-dark hover:bg-ink/90',
  'primary-dark': 'bg-brass text-ink font-bold hover:bg-brass/90',
  'secondary-dark': 'border border-[#5E6E6B] text-on-dark hover:border-on-dark-muted',
};

const base =
  'inline-flex items-center rounded-full px-[26px] py-4 font-semibold no-underline min-h-[44px] box-border text-center';

export function Button({ variant = 'primary-light', className = '', href, children, ...rest }: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
