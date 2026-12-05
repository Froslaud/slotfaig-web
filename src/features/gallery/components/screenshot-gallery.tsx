"use client";

import { ChevronLeftIcon, ChevronRightIcon, ExpandIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";

import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { screenshots } from "@/features/gallery/data/screenshots";
import { useGalleryStore } from "@/features/gallery/store/gallery-store";

export function ScreenshotGallery() {
  const { openIndex, open, close, next, previous } = useGalleryStore();
  const current = openIndex === null ? null : screenshots[openIndex];

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
        {screenshots.map((shot, index) => (
          <li key={shot.id} className={index < 2 ? "col-span-2 lg:col-span-3" : "lg:col-span-2"}>
            <Reveal delay={(index % 4) * 0.05}>
              <button
                type="button"
                onClick={() => open(index, screenshots.length)}
                className="group frame-gold focus-visible:ring-ring relative block w-full overflow-hidden rounded-xl text-left outline-none focus-visible:ring-2"
                aria-label={`Ver en grande: ${shot.title}`}
              >
                <Image
                  src={shot.image}
                  alt={shot.caption}
                  placeholder="blur"
                  sizes={
                    index < 2
                      ? "(min-width: 1024px) 560px, 100vw"
                      : "(min-width: 1024px) 370px, 50vw"
                  }
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 to-transparent px-3 pt-8 pb-2">
                  <span className="font-display text-gold text-sm font-bold sm:text-base">
                    {shot.title}
                  </span>
                  <ExpandIcon
                    className="text-foreground/70 size-4 opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden
                  />
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <Dialog open={current !== null} onOpenChange={(isOpen) => (isOpen ? undefined : close())}>
        <DialogContent
          className="border-gold/40 bg-background max-w-[min(96vw,1200px)] gap-3 p-3 sm:max-w-[min(96vw,1200px)] sm:p-4"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") next();
            if (event.key === "ArrowLeft") previous();
          }}
        >
          {current ? (
            <>
              <div className="relative overflow-hidden rounded-lg">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={current.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Image
                      src={current.image}
                      alt={current.caption}
                      sizes="96vw"
                      className="h-auto w-full"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex items-center justify-between gap-3">
                <Button
                  variant="outline"
                  size="icon-lg"
                  onClick={previous}
                  aria-label="Captura anterior"
                >
                  <ChevronLeftIcon />
                </Button>
                <div className="text-center">
                  <DialogTitle className="font-display text-gold">{current.title}</DialogTitle>
                  <DialogDescription>{current.caption}</DialogDescription>
                </div>
                <Button
                  variant="outline"
                  size="icon-lg"
                  onClick={next}
                  aria-label="Captura siguiente"
                >
                  <ChevronRightIcon />
                </Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
