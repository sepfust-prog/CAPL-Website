import Image from "next/image";
import { cn } from "@/utils/cn";

type LogoProps = {
  className?: string;
  markOnly?: boolean;
};

export function Logo({ className, markOnly = false }: LogoProps) {
  if (markOnly) {
    return (
      <span className={cn("grid h-12 w-12 place-items-center overflow-hidden", className)}>
        <Image src="/capl-logo-transparent.png" alt="CAPL" width={146} height={48} className="h-10 w-32 max-w-none object-left object-cover" />
      </span>
    );
  }

  return (
    <Image
      src="/capl-logo-transparent.png"
      alt="CAPL - Cuttack Agrivet Private Limited"
      width={278}
      height={92}
      priority
      className={cn("h-auto w-[190px] sm:w-[232px]", className)}
    />
  );
}
