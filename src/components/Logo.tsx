import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";

type Props = {
  variant?: "dark" | "light";
  className?: string;
};

export function Logo({ variant = "dark", className }: Props) {
  const light = variant === "light";

  return (
    <Link href="/" aria-label="Smon Procurement home" className="inline-block">
      <Image
        src={light ? "/brand/logo-light.png" : "/brand/logo-lockup.png"}
        alt="smon Procurement"
        width={1200}
        height={308}
        className={clsx("block h-auto", className)}
        priority={!light}
      />
    </Link>
  );
}
