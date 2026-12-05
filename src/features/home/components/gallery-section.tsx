import { SectionHeading } from "@/components/shared/section-heading";
import { ScreenshotGallery } from "@/features/gallery/components/screenshot-gallery";

export function GallerySection() {
  return (
    <section id="capturas" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Capturas"
        title="Así se ve en tu teléfono"
        description="Pantallas reales de la versión de prueba. Tocá una para verla en grande."
      />
      <div className="mt-12">
        <ScreenshotGallery />
      </div>
    </section>
  );
}
