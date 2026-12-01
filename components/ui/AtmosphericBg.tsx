interface AtmosphericBgProps {
  className?: string;
  opacity?: number;
}

export default function AtmosphericBg({ className = "", opacity = 0.6 }: AtmosphericBgProps) {
  return (
    <div
      className={`ambient-bg pointer-events-none absolute inset-0 ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    />
  );
}
