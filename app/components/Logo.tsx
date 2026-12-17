type Props = {
  size?: number;
  className?: string;
};

export default function Logo({ size = 32, className = '' }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      role="img"
      aria-label="Tasis"
      className={className}
    >
      <defs>
        <linearGradient id="tasisGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill="url(#tasisGrad)" />
      <path
        d="M8 11h16"
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M16 11v13"
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="23" cy="21" r="2.2" fill="#ffffff" opacity="0.85" />
    </svg>
  );
}
