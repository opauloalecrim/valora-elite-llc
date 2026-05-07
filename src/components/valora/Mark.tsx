import logo from "@/assets/valora-logo.png";

type Props = { className?: string; size?: number };

export function ValoraMark({ className, size = 40 }: Props) {
  return (
    <img
      src={logo}
      alt="Valora Company"
      width={size}
      height={size}
      className={className}
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
}
