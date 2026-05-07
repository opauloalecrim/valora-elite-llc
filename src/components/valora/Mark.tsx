type Props = { className?: string; size?: number };

export function ValoraMark({ className, size = 40 }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Valora Company"
    >
      <path
        d="M8 12 L30 50 L52 12"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        fill="none"
      />
      <path
        d="M18 12 L30 33 L42 12"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="square"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}
