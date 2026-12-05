import Image from "next/image";
import Link from "next/link";

import emblem from "@/assets/brand/logo-emblema.webp";
import { businessConfig } from "@/config/business.config";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group focus-visible:ring-ring inline-flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2",
        className,
      )}
      aria-label={`${businessConfig.name}, ir al inicio`}
    >
      <Image
        src={emblem}
        alt=""
        className="size-9 transition-transform group-hover:rotate-6"
        sizes="36px"
        priority
      />
      <span className="text-gold-gradient font-display text-xl font-black tracking-wider">
        {businessConfig.name.toUpperCase()}
      </span>
    </Link>
  );
}
