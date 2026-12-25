import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import GalleryLightbox from "../components/GalleryLightbox";
import ImageWithLoader from "../components/ImageWithLoader";
import { GALLERY_SANTRI_IMAGES } from "../constants/assets";

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-islamic pt-24 pb-10 md:pt-28 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-gold-300 ring-1 ring-inset ring-white/20 backdrop-blur-sm">
              <span className="text-[10px] font-semibold uppercase tracking-wider sm:text-[11px]">
                Dokumentasi Ma&apos;had
              </span>
            </span>

            <Link
              to="/profile#galeri"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-300 transition-colors hover:text-gold-200 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              Kembali ke Profil
            </Link>
          </div>

          <div className="max-w-2xl">
            <h1 className="section-heading text-white">
              Galeri Kegiatan Santri
            </h1>
            <p className="section-copy mt-2 text-pretty text-white/80">
              Dokumentasi keseharian, pengajian, serta kebersamaan santri Ma&apos;had Asy-Syakiroh Buntet Pesantren ({GALLERY_SANTRI_IMAGES.length} foto).
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {GALLERY_SANTRI_IMAGES.map((src, index) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(index)}
                className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-primary-50 ring-1 ring-slate-200/80 transition-shadow duration-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 sm:rounded-2xl"
              >
                <ImageWithLoader
                  src={src}
                  alt={`Kegiatan santri Ma'had Asy-Syakiroh ${index + 1}`}
                  loading="lazy"
                  showSpinner
                  skeletonClassName="bg-primary-100/80 text-primary-600"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      <GalleryLightbox
        images={GALLERY_SANTRI_IMAGES}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </div>
  );
}
