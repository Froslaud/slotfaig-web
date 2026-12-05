import Image from "next/image";
import Link from "next/link";

import emblem from "@/assets/brand/logo-emblema.webp";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 pt-24 pb-16 text-center">
      <Image src={emblem} alt="" className="size-24 opacity-80" sizes="96px" />
      <h1 className="text-gold-gradient mt-6 text-4xl font-black">Giro vacío</h1>
      <p className="text-muted-foreground mt-3 text-lg">Esta página no existe o se movió.</p>
      <Button variant="gold" size="lg" className="mt-8" asChild>
        <Link href="/">Volver al inicio</Link>
      </Button>
    </div>
  );
}
