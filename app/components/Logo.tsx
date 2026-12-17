type Props = {
  size?: number;
  className?: string;
  gold?: boolean;
};

export default function Logo({ size = 32, className = '', gold = false }: Props) {
  const id = gold ? 'tasisGold' : 'tasisAccent';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      role="img"
      aria-label="Tasis"
      className={className}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          {gold ? (
            <>
              <stop offset="0%" stopColor="#e6c260" />
              <stop offset="55%" stopColor="#c9a227" />
              <stop offset="100%" stopColor="#8a6d1a" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#0d9488" />
            </>
          )}
        </linearGradient>
      </defs>

      <circle cx="20" cy="20" r="18" fill={`url(#${id})`} />

      <path
        d="M13 15.5 H27"
        stroke="#ffffff"
        strokeWidth="3.4"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M20 15.5 V27"
        stroke="#ffffff"
        strokeWidth="3.4"
        strokeLinecap="round"
        opacity="0.95"
      />

      <circle cx="27" cy="25" r="2.2" fill="#ffffff" opacity="0.9" />

      <circle
        cx="20"
        cy="20"
        r="18"
        fill="none"
        stroke={gold ? '#f0d98a' : '#34d399'}
        strokeWidth="1.2"
        opacity="0.5"
      />
    </svg>
  );
}
