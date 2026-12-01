import Image from "next/image";

export function Brand({ size = 46, label, href = "#inicio" }: { size?: number; label: string; href?: string }) {
  return (
    <a className="brand" href={href} aria-label={label}>
      <Image src="/images/logo-circle.png" alt="" width={size} height={size} sizes={`${size}px`} />
      <span aria-hidden="true">Sekko <span>Sushi</span></span>
    </a>
  );
}
