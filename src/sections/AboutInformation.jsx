import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Expand,
  Heart,
  Shield,
  Star,
} from "lucide-react";
import { FadeInSection } from "../components/FadeInSection";
import GalleryLightbox from "../components/GalleryLightbox";
import ImageWithLoader from "../components/ImageWithLoader";
import { GALLERY_SANTRI_IMAGES, SANTRI_IMAGE_URL } from "../constants/assets";

const missions = [
  "Menanamkan nilai keimanan dan ketakwaan kepada Allah SWT.",
  "Mengembangkan keilmuan keislaman melalui pembelajaran yang terarah.",
  "Membentuk akhlak dan adab mulia dalam kehidupan sehari-hari.",
  "Membiasakan kedisiplinan, tanggung jawab, dan kemandirian.",
  "Mengembangkan potensi, bakat, dan kreativitas santri.",
  "Menumbuhkan kepedulian sosial serta semangat pengabdian.",
];

const values = [
  { icon: BookOpen, title: "Keilmuan", description: "Mencintai ilmu dan menjaga semangat belajar sepanjang hayat." },
  { icon: Heart, title: "Adab dan Akhlak", description: "Mengutamakan sikap santun, tawadhu, dan perilaku terpuji." },
  { icon: Shield, title: "Kemandirian", description: "Membangun tanggung jawab pribadi dan kemampuan mengelola diri." },
  { icon: Star, title: "Kebersamaan", description: "Tumbuh dalam ukhuwah dan siap memberi manfaat bagi lingkungan." },
];

const santriGallerySlots = [
  "Kegiatan Santri",
  "Pengajian dan Pembelajaran",
  "Kebersamaan Santri",
];

const eyebrowClass = "text-[10px] font-semibold uppercase tracking-wider text-primary-600 sm:text-[11px]";
const sectionHeadingClass = "section-heading mt-3 text-primary-900";

function PortraitFrame({ src, alt, flip = false, zoom = 1, align = "left", flushBottom = false, name, role, className = "" }) {
  return (
    <div className={`relative min-h-0 overflow-hidden rounded-2xl bg-primary-50/60 ${className}`}>
      <ImageWithLoader
        src={src}
        alt={alt}
        showSpinner
        skeletonClassName="bg-primary-100/40 text-primary-700"
        wrapperClassName="absolute inset-0 h-full w-full"
        className="h-full w-full object-cover object-top"
        style={{
          transform: `scaleX(${flip ? -zoom : zoom}) scaleY(${zoom})`,
          transformOrigin: "center top",
        }}
        onError={(event) => {
          event.currentTarget.src = SANTRI_IMAGE_URL;
        }}
      />
      {name && role && (
        <div
          className={`absolute z-10 border border-white/20 bg-[#0e4a38]/80 px-4 py-2.5 text-white shadow-sm backdrop-blur-md ${
            flushBottom
              ? "bottom-0 left-0 right-0 rounded-b-2xl"
              : "bottom-3 left-3 right-3 rounded-xl"
          } ${align === "right" ? "text-right" : "text-left"}`}
        >
          <p className="text-sm font-bold leading-snug sm:text-base">{name}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-white/80 sm:text-sm">{role}</p>
        </div>
      )}
    </div>
  );
}

export default function AboutInformation() {
  const [activeIndex, setActiveIndex] = useState(null);
  const previewImages = GALLERY_SANTRI_IMAGES.slice(0, 6);

  return (
    <div className="overflow-x-hidden">
      <section id="sambutan" className="relative overflow-hidden scroll-mt-20 bg-islamic py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 max-w-3xl">
            <span className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-gold-300 ring-1 ring-inset ring-white/20 backdrop-blur-sm">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gold-300 sm:text-[11px]">Sambutan Pengasuh</span>
            </span>
            <h1 className="section-heading mt-3 whitespace-nowrap text-[clamp(0.8125rem,4vw,1.5rem)] text-white">Menjaga Ilmu, Adab, dan Kebersamaan</h1>
            <p className="section-copy mt-2 max-w-2xl text-pretty text-white/80">Pesan pengasuh untuk keluarga besar Ma&apos;had Asy-Syakiroh Buntet Pesantren.</p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-6">
            <div className="min-w-0 lg:h-full">
              <PortraitFrame
                src="/abah.png"
                alt="KH. Hasanuddin Kriyani - Pengasuh Ma'had Asy-Syakiroh"
                flip
                name="KH. Hasanuddin Kriyani"
                role="Pengasuh Ma'had Asy-Syakiroh"
                className="aspect-[3/4] w-full !bg-transparent ring-0 backdrop-blur-none lg:h-full lg:aspect-auto lg:!bg-white/10 lg:ring-1 lg:ring-white/20 lg:backdrop-blur-sm"
              />
            </div>

            <article className="min-w-0 w-full border-l-2 border-gold-400/70 pl-4 text-pretty text-sm font-normal leading-[1.65] text-white/90 sm:pl-5">
              <div className="space-y-3">
                <p className="italic font-semibold text-gold-300">Assalamu&apos;alaikum warahmatullahi wabarakatuh.</p>
                <p>Segala puji bagi Allah SWT yang telah melimpahkan rahmat dan karunia-Nya kepada kita semua. Shalawat serta salam semoga senantiasa tercurah kepada Nabi Muhammad SAW, keluarga, sahabat, dan seluruh umat yang mengikuti ajarannya.</p>
                <p>Selamat datang di website resmi Ma&apos;had Asy-Syakiroh Buntet Pesantren. Website ini kami hadirkan sebagai sarana mengenalkan lingkungan pendidikan, kegiatan, dan informasi Ma&apos;had Asy-Syakiroh kepada masyarakat luas.</p>
                <p>Bagi kami, pendidikan pesantren bukan hanya tentang memperoleh pengetahuan, tetapi juga membentuk keimanan, akhlak, adab, kedisiplinan, dan kemandirian. Prosesnya berlangsung melalui pembelajaran, pembiasaan ibadah, keteladanan, serta kehidupan bersama yang mengajarkan tanggung jawab dan kepedulian.</p>
                <p>Setiap santri memiliki potensi dan perjalanan tumbuh yang berbeda. Karena itu, pendidikan dijalankan dengan kesungguhan, kesabaran, dan pendampingan agar santri berkembang menjadi pribadi yang berilmu, berakhlak mulia, dan bermanfaat bagi lingkungannya.</p>
                <p>Kami berharap Ma&apos;had Asy-Syakiroh terus menjadi lingkungan yang mendukung tumbuhnya generasi muslim yang mencintai ilmu, menjaga adab, dan siap mengamalkan nilai kebaikan dalam kehidupan sehari-hari.</p>
                <p>Terima kasih kepada orang tua dan wali santri, para guru, alumni, serta semua pihak yang telah memberikan doa, dukungan, dan kontribusi. Semoga segala ikhtiar kita mendapat keberkahan dan rida Allah SWT.</p>
                <p className="italic font-semibold text-gold-300">Wassalamu&apos;alaikum warahmatullahi wabarakatuh.</p>
              </div>
            </article>

          </div>
        </div>
      </section>

      <section id="visi" className="scroll-mt-20 bg-white py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection delay={0.1}>
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full bg-primary-50 px-4 py-1.5 text-primary-700 ring-1 ring-inset ring-primary-500/10"><span className={eyebrowClass}>Arah Pendidikan</span></span>
              <h2 className={sectionHeadingClass}>Visi, Misi, dan Nilai Utama</h2>
              <p className="section-copy mt-3 max-w-2xl text-slate-600">Landasan yang menjaga setiap proses pendidikan di Ma&apos;had Asy-Syakiroh.</p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <blockquote className="mt-6 overflow-hidden rounded-2xl border border-white/15 bg-[#0e4a38]/80 px-5 py-6 text-white shadow-lg shadow-emerald-950/15 backdrop-blur-md sm:px-8 sm:py-7 lg:px-10">
              <div className="border-l-2 border-amber-400 pl-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-200 sm:text-[11px]">Visi Ma&apos;had</p>
                <p className="section-lead mt-3 max-w-4xl font-semibold leading-relaxed">Terwujudnya generasi muslim yang berilmu, berakhlakul karimah, mandiri, dan mampu memberikan manfaat bagi agama, masyarakat, bangsa, dan negara.</p>
              </div>
            </blockquote>
          </FadeInSection>

          <div className="mt-8 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            <FadeInSection delay={0.3}>
              <div className="flex items-end justify-between border-b border-primary-100 pb-3">
                <div><span className={eyebrowClass}>Karakter Santri</span><h3 className="section-subheading mt-2 text-primary-900">Nilai Utama</h3></div>
                <span className="text-xs font-semibold text-primary-300">04 nilai</span>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 min-[375px]:grid-cols-2">
                {values.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="group rounded-2xl border border-slate-100 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg sm:p-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors group-hover:bg-primary-700 group-hover:text-white sm:h-10 sm:w-10"><Icon className="h-4 w-4 sm:h-5 sm:w-5" /></div>
                    <h4 className="mt-3 text-sm font-semibold leading-snug text-primary-900 sm:text-base">{title}</h4>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-500 sm:text-xs">{description}</p>
                  </div>
                ))}
              </div>
            </FadeInSection>

            <FadeInSection delay={0.4}>
              <div className="flex items-end justify-between border-b border-primary-100 pb-3">
                <div><span className={eyebrowClass}>Arah Gerak</span><h3 className="section-subheading mt-2 text-primary-900">Misi Ma&apos;had</h3></div>
                <span className="text-xs font-semibold text-primary-300">06 poin</span>
              </div>
              <ol className="mt-4 space-y-2.5">
                {missions.map((mission, index) => (
                  <li key={mission} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200 hover:bg-white hover:shadow-md">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary-700 text-xs font-bold text-white">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-xs leading-relaxed text-slate-600 sm:text-sm">{mission}</span>
                  </li>
                ))}
              </ol>
            </FadeInSection>
          </div>
        </div>
      </section>

      <section id="profil-lengkap" className="scroll-mt-20 bg-primary-50/40 py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-stretch lg:gap-x-6 lg:gap-y-8">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1">
              <FadeInSection delay={0.1}>
                <div className="max-w-3xl">
                  <span className="inline-flex rounded-full bg-white px-4 py-1.5 text-primary-700 ring-1 ring-inset ring-primary-500/10"><span className={eyebrowClass}>Profil Lengkap</span></span>
                  <h2 className={sectionHeadingClass}>Tentang Ma&apos;had Asy-Syakiroh</h2>
                  <p className="section-copy mt-3 max-w-2xl text-slate-600">Sejarah, identitas, dan haluan pendidikan yang menjadi bagian dari perjalanan Pondok Buntet Pesantren.</p>
                </div>
              </FadeInSection>
            </div>

            <FadeInSection delay={0.3} className="min-w-0 lg:relative lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:h-full">
              <PortraitFrame
                src="/MAS_DEDE.png"
                alt="KH. M Abdullah Syukri - Pengasuh Ma'had Asy-Syakiroh"
                flip
                align="right"
                flushBottom
                name="KH. M Abdullah Syukri"
                role="Pengasuh Ma'had Asy-Syakiroh"
                className="aspect-[3/4] w-full lg:absolute lg:inset-x-0 lg:top-10 lg:bottom-0 lg:aspect-auto"
              />
            </FadeInSection>

            <div className="min-w-0 lg:col-start-1 lg:row-start-2">
              <FadeInSection delay={0.2}>
                <article className="section-copy space-y-3 leading-[1.55] text-slate-600 sm:leading-relaxed">
                <p><strong className="font-bold text-primary-900">Ma&apos;had Asy-Syakiroh 1 &amp; 2</strong> merupakan salah satu unit asrama putra dan putri di bawah naungan <strong className="font-bold text-primary-900">Yayasan Lembaga Pendidikan Islam (YLPI) Pondok Buntet Pesantren</strong>, Desa Mertapada Kulon, Kecamatan Astanajapura, Kabupaten Cirebon.</p>
                <p>Keberadaan ma&apos;had ini menyatu dengan sejarah panjang <strong className="font-bold text-primary-900">Pondok Buntet Pesantren</strong>, salah satu lembaga pendidikan Islam tertua di Indonesia yang dirintis oleh <strong className="font-bold text-primary-900">KH. Muqoyyim</strong> pada pertengahan abad ke-18. Sebagai bagian dari sistem pesantren yang terintegrasi, Ma&apos;had Asy-Syakiroh hadir untuk mewadahi santri mendalami ilmu agama (<em>tafaqquh fiddin</em>) sekaligus menempuh pendidikan formal di sekolah dan madrasah di lingkungan Buntet Pesantren.</p>
                <p>Nama &ldquo;Asy-Syakiroh&rdquo; dinisbatkan kepada <strong className="font-bold text-primary-900">Hj. Hawa Syakiroh</strong>, salah satu cucu keluarga besar pengasuh (cucu Nyai Nci, putri Ny. Hj. Umi Farhatussholihah). Dalam perjalanannya, Ma&apos;had Asy-Syakiroh 1 &amp; 2 diasuh oleh jajaran masyayikh Buntet Pesantren, di antaranya almarhum KH. Hasanuddin Kriyani dan Ny. Hj. Eni Khunaeniyah Fathoni, bersama dukungan keluarga besar pengasuh lainnya.</p>
                <p>Berhaluan <strong className="font-bold text-primary-900">Ahlussunnah wal Jama&apos;ah</strong>, Ma&apos;had Asy-Syakiroh memadukan tradisi pengajian kitab kuning, pembiasaan ibadah harian, dan kedisiplinan asrama untuk mencetak generasi santri yang luas ilmunya serta berakhlakul karimah sesuai tuntunan Rasulullah SAW.</p>
                </article>
              </FadeInSection>
            </div>
          </div>

          <FadeInSection delay={0.4}>
            <div id="galeri" className="mt-12 scroll-mt-24 border-t border-primary-100 pt-8">
              <div>
                <span className={eyebrowClass}>Dokumentasi Ma&apos;had</span>
                <h3 className="section-subheading mt-2 text-primary-900">Galeri Kegiatan Santri</h3>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3">
                {previewImages.map((src, index) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-primary-50 shadow-sm ring-1 ring-gray-200/70 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <ImageWithLoader
                      src={src}
                      alt={`Kegiatan santri Ma'had Asy-Syakiroh ${index + 1}`}
                      loading="lazy"
                      showSpinner
                      skeletonClassName="bg-primary-100/80 text-primary-600"
                      wrapperClassName="h-full w-full"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-primary-800 opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100">
                      <Expand className="h-4 w-4" />
                    </div>
                  </button>
                ))}
              </div>
              <div className="mt-8 flex justify-center">
                <Link
                  to="/galeri"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-600"
                >
                  Lihat Semua ({GALLERY_SANTRI_IMAGES.length} Foto)
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </FadeInSection>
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
