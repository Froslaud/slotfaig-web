"use client";

import { MenuIcon } from "lucide-react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import { BrandLogo } from "@/components/layout/brand-logo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { businessConfig } from "@/config/business.config";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-border bg-background/85 border-b backdrop-blur-md"
          : "from-background/80 bg-gradient-to-b to-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <BrandLogo />

        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {businessConfig.nav.map((item) => (
            <Button key={item.href} variant="ghost" asChild>
              <Link href={item.href}>{item.label}</Link>
            </Button>
          ))}
          <Button variant="gold" size="sm" className="ml-2" asChild>
            <Link href="/soporte/?motivo=tester">Quiero probarlo</Link>
          </Button>
        </nav>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon-lg" className="md:hidden" aria-label="Abrir menú">
              <MenuIcon className="size-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="border-border bg-background w-72">
            <SheetHeader>
              <SheetTitle className="text-gold-gradient">{businessConfig.name}</SheetTitle>
              <SheetDescription>{businessConfig.tagline}</SheetDescription>
            </SheetHeader>
            <nav aria-label="Menú móvil" className="flex flex-col gap-1 px-4">
              {businessConfig.nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="hover:bg-accent rounded-md px-3 py-3 text-lg"
                >
                  {item.label}
                </Link>
              ))}
              <Button variant="gold" size="lg" className="mt-4" asChild>
                <Link href="/soporte/?motivo=tester" onClick={() => setOpen(false)}>
                  Quiero probarlo
                </Link>
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </motion.header>
  );
}
