import {
  BookOpen,
  CalendarDays,
  Camera,
  Heart,
  ImagePlus,
  Shield,
  Star,
} from "lucide-react";
import { FadeInSection } from "../components/FadeInSection";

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

function PortraitFrame({ src, alt, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/80 bg-gradient-to-br from-primary-50 via-white to-gold-50 shadow-[0_16px_40px_rgba(15,118,110,0.12)] ${className}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-top"
        onError={(event) => {
          event.currentTarget.src = "/santri.png";
        }}
      />
    </div>
  );
}

export default function AboutInformation() {
  return (
    <div className="overflow-x-hidden">
      <section id="sambutan" className="scroll-mt-20 bg-slate-50/70 py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection delay={0.1}>
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full bg-primary-50 px-4 py-1.5 text-primary-700 ring-1 ring-inset ring-primary-500/10">
                <span className={eyebrowClass}>Sambutan Pengasuh</span>
              </span>
              <h1 className="section-heading mt-4 max-w-2xl text-primary-900">
                Menjaga Ilmu, Adab, dan Kebersamaan
              </h1>
              <p className="section-copy mt-3 max-w-2xl text-slate-600">
                Pesan pengasuh untuk keluarga besar Ma&apos;had Asy-Syakiroh Buntet Pesantren.
              </p>
            </div>
          </FadeInSection>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
            <FadeInSection delay={0.2}>
              <div className="mx-auto w-full max-w-[520px] rounded-[1.75rem] border border-primary-100 bg-white/80 p-3 shadow-[0_20px_60px_rgba(15,118,110,0.1)] sm:p-4 lg:max-w-none">
                <PortraitFrame
                  src="/abah.png"
                  alt="Kyai Pengasuh Ma'had Asy-Syakiroh"
                  className="aspect-[4/3] max-h-[280px] sm:max-h-none"
                />
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <PortraitFrame
                    src="/nyai.png"
                    alt="Nyai Pengasuh Ma'had Asy-Syakiroh"
                    className="aspect-[4/3] max-h-[150px] sm:max-h-none"
                  />
                  <div className="flex min-h-[110px] flex-col justify-center rounded-2xl border border-gold-100 bg-gold-50/70 p-3 sm:p-4">
                    <CalendarDays className="h-5 w-5 text-gold-600" />
                    <p className="mt-2 text-xs font-bold leading-snug text-primary-900 sm:text-sm">Ruang tumbuh santri yang berilmu dan beradab.</p>
                  </div>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.3}>
              <article className="max-w-prose text-slate-600">
                <div className="section-copy space-y-4 leading-[1.55] sm:leading-relaxed">
                  <p className="font-semibold text-primary-800">Assalamu&apos;alaikum warahmatullahi wabarakatuh.</p>
                  <p>Segala puji bagi Allah SWT yang telah melimpahkan rahmat dan karunia-Nya kepada kita semua. Shalawat serta salam semoga senantiasa tercurah kepada Nabi Muhammad SAW, keluarga, sahabat, dan seluruh umat yang mengikuti ajarannya.</p>
                  <p>Selamat datang di website resmi Ma&apos;had Asy-Syakiroh Buntet Pesantren. Website ini kami hadirkan sebagai sarana mengenalkan lingkungan pendidikan, kegiatan, dan informasi Ma&apos;had Asy-Syakiroh kepada masyarakat luas.</p>
                  <p>Bagi kami, pendidikan pesantren bukan hanya tentang memperoleh pengetahuan, tetapi juga membentuk keimanan, akhlak, adab, kedisiplinan, dan kemandirian. Prosesnya berlangsung melalui pembelajaran, pembiasaan ibadah, keteladanan, serta kehidupan bersama yang mengajarkan tanggung jawab dan kepedulian.</p>
                  <p>Setiap santri memiliki potensi dan perjalanan tumbuh yang berbeda. Karena itu, pendidikan dijalankan dengan kesungguhan, kesabaran, dan pendampingan agar santri berkembang menjadi pribadi yang berilmu, berakhlak mulia, dan bermanfaat bagi lingkungannya.</p>
                  <p>Kami berharap Ma&apos;had Asy-Syakiroh terus menjadi lingkungan yang mendukung tumbuhnya generasi muslim yang mencintai ilmu, menjaga adab, dan siap mengamalkan nilai kebaikan dalam kehidupan sehari-hari.</p>
                  <p>Terima kasih kepada orang tua dan wali santri, para guru, alumni, serta semua pihak yang telah memberikan doa, dukungan, dan kontribusi. Semoga segala ikhtiar kita mendapat keberkahan dan rida Allah SWT.</p>
                  <p>Wassalamu&apos;alaikum warahmatullahi wabarakatuh.</p>
                </div>

                <div className="mt-6 border-l-4 border-gold-500 bg-white/80 px-4 py-3 shadow-sm sm:px-5">
                  <p className="text-sm font-bold text-primary-800 sm:text-base">[ISI: Nama Penyampai Sambutan]</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">[ISI: Jabatan / Pengasuh Ma&apos;had] (menunggu konfirmasi nama dan jabatan)</p>
                </div>
              </article>
            </FadeInSection>
          </div>
        </div>
      </section>

      <section id="visi" className="scroll-mt-20 bg-white py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection delay={0.1}>
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full bg-primary-50 px-4 py-1.5 text-primary-700 ring-1 ring-inset ring-primary-500/10"><span className={eyebrowClass}>Arah Pendidikan</span></span>
              <h2 className={sectionHeadingClass}>Visi, Misi, dan Nilai Utama</h2>
              <p className="section-copy mt-3 max-w-2xl text-slate-600">Landasan yang menjaga setiap proses pendidikan di Ma&apos;had Asy-Syakiroh.</p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <blockquote className="mt-8 overflow-hidden rounded-[1.75rem] border border-primary-700/30 bg-primary-900 px-5 py-6 text-white shadow-xl shadow-primary-900/10 sm:px-8 sm:py-8 lg:px-10">
              <div className="flex items-start gap-4">
                <span className="mt-1 h-10 w-1 flex-shrink-0 rounded-full bg-gold-400" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-gold-300 sm:text-[11px]">Visi Ma&apos;had</p>
                  <p className="section-lead mt-3 max-w-4xl font-semibold leading-relaxed">Terwujudnya generasi muslim yang berilmu, berakhlakul karimah, mandiri, dan mampu memberikan manfaat bagi agama, masyarakat, bangsa, dan negara.</p>
                </div>
              </div>
            </blockquote>
          </FadeInSection>

          <div className="mt-10 grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
            <FadeInSection delay={0.3}>
              <div className="flex items-end justify-between border-b border-primary-100 pb-3">
                <div>
                  <span className={eyebrowClass}>Arah Gerak</span>
                  <h3 className="section-subheading mt-2 text-primary-900">Misi Ma&apos;had</h3>
                </div>
                <span className="text-xs font-semibold text-primary-300">06 poin</span>
              </div>
              <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {missions.map((mission, index) => (
                  <li key={mission} className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-200 hover:bg-white hover:shadow-md">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary-700 text-xs font-bold text-white">{String(index + 1).padStart(2, "0")}</span>
                    <span className="text-xs leading-relaxed text-slate-600 sm:text-sm">{mission}</span>
                  </li>
                ))}
              </ol>
            </FadeInSection>

            <FadeInSection delay={0.4}>
              <div className="flex items-end justify-between border-b border-primary-100 pb-3">
                <div>
                  <span className={eyebrowClass}>Karakter Santri</span>
                  <h3 className="section-subheading mt-2 text-primary-900">Nilai Utama</h3>
                </div>
                <span className="text-xs font-semibold text-primary-300">04 nilai</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {values.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="group rounded-2xl border border-slate-100 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg sm:p-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 text-primary-700 transition-colors group-hover:bg-primary-700 group-hover:text-white sm:h-10 sm:w-10"><Icon className="h-4 w-4 sm:h-5 sm:w-5" /></div>
                    <h4 className="mt-3 text-sm font-semibold leading-snug text-primary-900 sm:text-base">{title}</h4>
                    <p className="mt-2 text-[11px] leading-relaxed text-slate-500 sm:text-xs">{description}</p>
                  </div>
                ))}
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      <section id="profil-lengkap" className="scroll-mt-20 bg-primary-50/40 py-12 md:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection delay={0.1}>
            <div className="max-w-3xl">
              <span className="inline-flex rounded-full bg-white px-4 py-1.5 text-primary-700 ring-1 ring-inset ring-primary-500/10"><span className={eyebrowClass}>Profil Lengkap</span></span>
              <h2 className={sectionHeadingClass}>Tentang Ma&apos;had Asy-Syakiroh</h2>
              <p className="section-copy mt-3 max-w-2xl text-slate-600">Sejarah, identitas, dan haluan pendidikan yang menjadi bagian dari perjalanan Pondok Buntet Pesantren.</p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <article className="section-copy mx-auto mt-8 max-w-3xl space-y-4 leading-[1.55] text-slate-600 sm:leading-relaxed">
              <p><strong className="font-bold text-primary-900">Ma&apos;had Asy-Syakiroh 1 &amp; 2</strong> merupakan salah satu unit asrama putra dan putri di bawah naungan <strong className="font-bold text-primary-900">Yayasan Lembaga Pendidikan Islam (YLPI) Pondok Buntet Pesantren</strong>, Desa Mertapada Kulon, Kecamatan Astanajapura, Kabupaten Cirebon.</p>
              <p>Keberadaan ma&apos;had ini menyatu dengan sejarah panjang <strong className="font-bold text-primary-900">Pondok Buntet Pesantren</strong>, salah satu lembaga pendidikan Islam tertua di Indonesia yang dirintis oleh <strong className="font-bold text-primary-900">KH. Muqoyyim</strong> pada pertengahan abad ke-18. Sebagai bagian dari sistem pesantren yang terintegrasi, Ma&apos;had Asy-Syakiroh hadir untuk mewadahi santri mendalami ilmu agama (<em>tafaqquh fiddin</em>) sekaligus menempuh pendidikan formal di sekolah dan madrasah di lingkungan Buntet Pesantren.</p>
              <p>Nama &ldquo;Asy-Syakiroh&rdquo; dinisbatkan kepada <strong className="font-bold text-primary-900">Hj. Hawa Syakiroh</strong>, salah satu cucu keluarga besar pengasuh (cucu Nyai Nci, putri Ny. Hj. Umi Farhatussholihah). Dalam perjalanannya, Ma&apos;had Asy-Syakiroh 1 &amp; 2 diasuh oleh jajaran masyayikh Buntet Pesantren, di antaranya almarhum KH. Hasanuddin Kriyani dan Ny. Hj. Eni Khunaeniyah Fathoni, bersama dukungan keluarga besar pengasuh lainnya.</p>
              <p>Berhaluan <strong className="font-bold text-primary-900">Ahlussunnah wal Jama&apos;ah</strong>, Ma&apos;had Asy-Syakiroh memadukan tradisi pengajian kitab kuning, pembiasaan ibadah harian, dan kedisiplinan asrama untuk mencetak generasi santri yang luas ilmunya serta berakhlakul karimah sesuai tuntunan Rasulullah SAW.</p>
            </article>
          </FadeInSection>

          <FadeInSection delay={0.3}>
            <div className="mt-12 border-t border-primary-100 pt-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className={eyebrowClass}>Dokumentasi Ma&apos;had</span>
                  <h3 className="section-subheading mt-2 text-primary-900">Galeri Kegiatan Santri</h3>
                </div>
                <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-primary-700 ring-1 ring-inset ring-primary-100">
                  <Camera className="h-3.5 w-3.5" />
                  Foto menyusul
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {santriGallerySlots.map((title) => (
                  <div key={title} className="group overflow-hidden rounded-2xl border border-dashed border-primary-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary-400 hover:shadow-lg">
                    <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-primary-50 via-white to-gold-50 p-5 text-center">
                      <div>
                        <ImagePlus className="mx-auto h-8 w-8 text-primary-300 transition-colors group-hover:text-primary-600" />
                        <p className="mt-3 text-sm font-semibold leading-snug text-primary-800">{title}</p>
                        <p className="mt-1 text-[11px] leading-relaxed text-slate-400 sm:text-xs">Ruang dokumentasi kegiatan santri.</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
}
