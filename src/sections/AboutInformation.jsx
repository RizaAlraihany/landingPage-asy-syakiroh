import { BookOpen, Heart, ImagePlus, Shield, Star } from "lucide-react";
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

export default function AboutInformation() {
  return (
    <>
      <section id="sambutan" className="scroll-mt-20 bg-slate-50/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <FadeInSection delay={0.1} className="flex justify-center">
              <div className="relative max-w-[270px]">
                <div className="absolute inset-5 rounded-full bg-gold-100 blur-3xl" />
                <img src="/abah.png" alt="Kyai Pengasuh Ma'had Asy-Syakiroh" className="relative z-10 h-auto w-full object-contain drop-shadow-xl" onError={(e) => { e.currentTarget.src = "/santri.png"; }} />
              </div>
            </FadeInSection>

            <FadeInSection delay={0.2}>
            <span className="inline-block rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary-700 ring-1 ring-inset ring-primary-500/10">
              Sambutan
            </span>
            <h2 className="mt-5 max-w-2xl text-2xl font-extrabold leading-tight tracking-tight text-primary-900 sm:text-3xl md:text-4xl">
              Menjaga Ilmu, Adab, dan Kebersamaan
            </h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-gray-600 md:text-base">
              <p>Assalamu&apos;alaikum warahmatullahi wabarakatuh.</p>
              <p>
                Segala puji bagi Allah SWT yang telah melimpahkan rahmat dan karunia-Nya kepada kita
                semua. Shalawat serta salam semoga senantiasa tercurah kepada Nabi Muhammad SAW,
                keluarga, sahabat, dan seluruh umat yang mengikuti ajarannya.
              </p>
              <p>
                Selamat datang di website resmi Ma&apos;had Asy-Syakiroh Buntet Pesantren. Website ini kami
                hadirkan sebagai sarana mengenalkan lingkungan pendidikan, kegiatan, dan informasi
                Ma&apos;had Asy-Syakiroh kepada masyarakat luas.
              </p>
            </div>
            </FadeInSection>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <FadeInSection delay={0.3}>
              <div className="space-y-4 text-sm leading-relaxed text-gray-600 md:text-base">
                <p>
                  Bagi kami, pendidikan pesantren bukan hanya tentang memperoleh pengetahuan, tetapi
                  juga membentuk keimanan, akhlak, adab, kedisiplinan, dan kemandirian. Prosesnya
                  berlangsung melalui pembelajaran, pembiasaan ibadah, keteladanan, serta kehidupan
                  bersama yang mengajarkan tanggung jawab dan kepedulian.
                </p>
                <p>
                  Setiap santri memiliki potensi dan perjalanan tumbuh yang berbeda. Karena itu,
                  pendidikan dijalankan dengan kesungguhan, kesabaran, dan pendampingan agar santri
                  berkembang menjadi pribadi yang berilmu, berakhlak mulia, dan bermanfaat bagi
                  lingkungannya.
                </p>
                <p>
                  Kami berharap Ma&apos;had Asy-Syakiroh terus menjadi lingkungan yang mendukung tumbuhnya
                  generasi muslim yang mencintai ilmu, menjaga adab, dan siap mengamalkan nilai
                  kebaikan dalam kehidupan sehari-hari. Terima kasih kepada orang tua dan wali santri,
                  para guru, alumni, serta semua pihak yang telah memberikan doa, dukungan, dan
                  kontribusi. Semoga segala ikhtiar kita mendapat keberkahan dan rida Allah SWT.
                </p>
                <p>Wassalamu&apos;alaikum warahmatullahi wabarakatuh.</p>
                <div className="border-l-4 border-gold-500 pl-4 pt-2">
                  <p className="font-bold text-primary-800">[ISI: Nama Penyampai Sambutan]</p>
                  <p className="text-sm text-gray-400">[ISI: Jabatan / Pengasuh Ma&apos;had] (menunggu konfirmasi nama &amp; jabatan)</p>
                </div>
              </div>
            </FadeInSection>

            <FadeInSection delay={0.4} className="flex justify-center lg:justify-end">
              <div className="relative max-w-[250px]">
                <div className="absolute inset-5 rounded-full bg-primary-100 blur-3xl" />
                <img src="/nyai.png" alt="Nyai Pengasuh Ma'had Asy-Syakiroh" className="relative z-10 h-auto w-full object-contain drop-shadow-xl" />
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      <section id="visi" className="scroll-mt-20 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection delay={0.1}>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-block rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary-700 ring-1 ring-inset ring-primary-500/10">
                Arah Pendidikan
              </span>
              <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-primary-900 sm:text-3xl md:text-4xl">
                Visi dan Misi Ma&apos;had
              </h2>
              <blockquote className="mt-6 border-l-4 border-gold-500 bg-gold-50/50 px-5 py-4 text-left text-base font-semibold leading-relaxed text-primary-900 md:px-7 md:text-lg">
                Terwujudnya generasi muslim yang berilmu, berakhlakul karimah, mandiri, dan mampu memberikan manfaat bagi agama, masyarakat, bangsa, dan negara.
              </blockquote>
            </div>
          </FadeInSection>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
            <FadeInSection delay={0.2}>
              <h3 className="text-2xl font-bold leading-tight text-primary-900">Misi</h3>
              <ol className="mt-5 space-y-3">
                {missions.map((mission, index) => (
                  <li key={mission} className="flex items-start gap-3 text-sm leading-relaxed text-gray-600 md:text-base">
                    <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-bold text-primary-700">{index + 1}</span>
                    <span>{mission}</span>
                  </li>
                ))}
              </ol>
            </FadeInSection>

            <FadeInSection delay={0.3}>
              <h3 className="text-2xl font-bold leading-tight text-primary-900">Nilai Utama</h3>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {values.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="rounded-2xl border border-gray-100 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 text-base font-bold leading-tight text-gray-900">{title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">{description}</p>
                  </div>
                ))}
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      <section id="profil-lengkap" className="scroll-mt-20 bg-slate-50/60 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeInSection delay={0.1}>
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-block rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary-700 ring-1 ring-inset ring-primary-500/10">
                Profil Lengkap
              </span>
              <h2 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-primary-900 sm:text-3xl md:text-4xl">
                Tentang Ma&apos;had Asy-Syakiroh
              </h2>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.2}>
            <div className="mx-auto mt-10 max-w-4xl space-y-5 text-sm leading-relaxed text-gray-600 md:text-base">
              <p>Ma&apos;had Asy-Syakiroh 1 &amp; 2 merupakan salah satu unit asrama (pondok pesantren) putra dan putri di bawah naungan Yayasan Lembaga Pendidikan Islam (YLPI) Pondok Buntet Pesantren, Desa Mertapada Kulon, Kecamatan Astanajapura, Kabupaten Cirebon.</p>
              <p>Keberadaan ma&apos;had ini menyatu dengan sejarah panjang Pondok Buntet Pesantren, salah satu lembaga pendidikan Islam tertua di Indonesia yang dirintis oleh KH. Muqoyyim pada pertengahan abad ke-18. Sebagai bagian dari sistem pesantren yang terintegrasi, Ma&apos;had Asy-Syakiroh hadir untuk mewadahi santri mendalami ilmu agama (<em>tafaqquh fiddin</em>) sekaligus menempuh pendidikan formal di sekolah dan madrasah di lingkungan Buntet Pesantren.</p>
              <p>Nama &ldquo;Asy-Syakiroh&rdquo; dinisbatkan kepada Hj. Hawa Syakiroh, salah satu cucu keluarga besar pengasuh (cucu Nyai Nci, putri Ny. Hj. Umi Farhatussholihah). Dalam perjalanannya, Ma&apos;had Asy-Syakiroh 1 &amp; 2 diasuh oleh jajaran masyayikh Buntet Pesantren, di antaranya almarhum KH. Hasanuddin Kriyani (sesepuh Pondok Buntet Pesantren) dan Ny. Hj. Eni Khunaeniyah Fathoni, bersama dukungan keluarga besar pengasuh lainnya.</p>
              <p>Berhaluan Ahlussunnah wal Jama&apos;ah, Ma&apos;had Asy-Syakiroh memadukan tradisi pengajian kitab kuning, pembiasaan ibadah harian, dan kedisiplinan asrama untuk mencetak generasi santri yang luas ilmunya serta berakhlakul karimah sesuai tuntunan Rasulullah SAW.</p>
            </div>
          </FadeInSection>

          <FadeInSection delay={0.3}>
            <div className="mx-auto mt-14 max-w-6xl">
              <div className="mb-6 text-center">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-primary-600">Dokumentasi Ma&apos;had</span>
                <h3 className="mt-2 text-2xl font-extrabold leading-tight text-primary-900 sm:text-3xl">Galeri Kegiatan Santri</h3>
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-gray-500">Foto kegiatan santri akan ditambahkan setelah dokumentasi siap.</p>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {santriGallerySlots.map((title) => (
                  <div key={title} className="group overflow-hidden rounded-2xl border border-dashed border-primary-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary-400 hover:shadow-lg">
                    <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-primary-50 via-white to-gold-50 p-6 text-center">
                      <div>
                        <ImagePlus className="mx-auto h-8 w-8 text-primary-300 transition-colors group-hover:text-primary-600" />
                        <p className="mt-3 text-sm font-bold text-primary-800">{title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-gray-400">Slot foto menyusul.</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeInSection>

        </div>
      </section>
    </>
  );
}
