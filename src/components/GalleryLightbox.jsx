import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import ImageWithLoader from "./ImageWithLoader";

export default function GalleryLightbox({ images, activeIndex, onClose, onChangeIndex }) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % images.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, images.length, onClose, onChangeIndex]);

  if (activeIndex === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Pratinjau foto kegiatan santri"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Tutup pratinjau"
        className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onChangeIndex((activeIndex - 1 + images.length) % images.length);
        }}
        aria-label="Foto sebelumnya"
        className="absolute left-3 md:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>

      <div
        className="relative max-h-[85vh] max-w-5xl overflow-hidden rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <ImageWithLoader
          src={images[activeIndex]}
          alt={`Kegiatan santri ${activeIndex + 1}`}
          showSpinner
          skeletonClassName="bg-white/10 text-white rounded-2xl"
          wrapperClassName="flex min-h-[240px] min-w-[260px] items-center justify-center rounded-2xl"
          className="max-h-[85vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
        />
        <div className="mt-3 text-center text-xs font-medium text-white/75">
          {activeIndex + 1} / {images.length}
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onChangeIndex((activeIndex + 1) % images.length);
        }}
        aria-label="Foto berikutnya"
        className="absolute right-3 md:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
      >
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
