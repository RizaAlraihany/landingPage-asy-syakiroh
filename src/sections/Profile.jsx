import { Shield, Heart, BookOpen, Star, ArrowRight, Users, Award } from "lucide-react";
import { Link } from "react-router-dom";
import { FadeInSection } from "../components/FadeInSection";
import ImageWithLoader from "../components/ImageWithLoader";
import { PROFILE_IMAGE_URL } from "../constants/assets";

const pillars = [
  { icon: BookOpen, title: "Ilmu Agama", desc: "Pengajian kitab kuning, Al-Qur'an, dan ilmu syariat secara terarah." },
  { icon: Heart, title: "Akhlakul Karimah", desc: "Pembentukan karakter melalui keteladanan dan pembiasaan adab pesantren." },
  { icon: Shield, title: "Pendidikan Formal", desc: "Pendidikan formal berjenjang dalam lingkungan Buntet Pesantren." },
  { icon: Star, title: "Tradisi Keilmuan", desc: "Bagian dari tradisi keilmuan Buntet Pesantren sejak 1758." },
];

export default function Profile() {
  return (
    <section id="profil" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 -translate-y-1/2 translate-x-1/2 rounded-full bg-primary-50 opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 -translate-x-1/2 translate-y-1/2 rounded-full bg-gold-50 opacity-50 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-x-12 gap-y-12 lg:grid-cols-2 lg:gap-y-8">
          <div className="min-w-0">
            <FadeInSection delay={0.1} className="flex h-full flex-col justify-center">
              <span className="mb-6 inline-block w-fit rounded-full bg-primary-50 px-4 py-1.5 text-[10px] sm:text-[11px] lg:text-sm font-semibold uppercase tracking-wider text-primary-700 ring-1 ring-inset ring-primary-500/10">
                Profil Pesantren
              </span>
              <div className="mb-4">
                <ImageWithLoader
                  src="/arabAsqBlack.png"
                  alt="مَعْهَدُ الشَّاكِرَةِ"
                  wrapperClassName="w-[180px] md:w-[220px] min-h-[44px]"
                  skeletonClassName="bg-primary-100/60 rounded-lg"
                  className="h-auto w-full object-contain opacity-90"
                  onError={(e) => { e.currentTarget.style.display = "none"; }}
                />
              </div>
              <h2 className="section-heading mb-4 max-w-xl text-primary-900">
                Ma&apos;had Asy-Syakiroh Buntet Pesantren
              </h2>
              <p className="section-lead border-l-4 border-gold-500 bg-gradient-to-r from-gold-50/50 to-transparent py-2 pl-4 font-medium text-gray-700">
                Mencetak santri <strong className="text-primary-800">berilmu</strong>, <strong className="text-primary-800">berakhlak</strong>, dan berlandaskan nilai Islam <span className="font-bold text-primary-800">Ahlussunnah Wal Jamaah</span>.
              </p>
            </FadeInSection>

            <FadeInSection delay={0.4} className="mt-8 flex h-full flex-col justify-start">
              <div className="section-copy mb-8 space-y-4 text-justify text-gray-600">
                <p><strong className="text-primary-800">Ma&apos;had Asy-Syakiroh 1 &amp; 2</strong> merupakan unit asrama pondok pesantren putra dan putri di bawah naungan <strong className="text-primary-800">YLPI Pondok Buntet Pesantren Cirebon</strong>.</p>
                <p>Ma&apos;had ini menyatu dengan sejarah Pondok Buntet Pesantren yang dirintis oleh KH. Muqoyyim pada pertengahan abad ke-18. Di dalamnya, santri mendalami ilmu agama, membiasakan ibadah dan adab, serta menempuh pendidikan formal di sekolah dan madrasah lingkungan Buntet Pesantren.</p>
                <p>Nama Asy-Syakiroh dinisbatkan kepada Hj. Hawa Syakiroh. Berhaluan Ahlussunnah wal Jama&apos;ah, ma&apos;had memadukan kitab kuning, kedisiplinan asrama, dan pembinaan akhlak sesuai tuntunan Rasulullah SAW.</p>
              </div>

              <blockquote className="mb-8 mt-2 border-l-4 border-primary-500 py-2 pl-5">
                <p className="font-arabic mb-2 text-2xl leading-loose text-primary-700">طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ</p>
                <p className="text-xs italic text-gray-400">&quot;Menuntut ilmu adalah kewajiban bagi setiap Muslim.&quot; &mdash; H.R. Ibnu Majah</p>
              </blockquote>

              <Link to="/profile" className="inline-flex w-fit items-center gap-2 rounded-xl bg-primary-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary-900/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-600">
                Lihat Profil Lengkap <ArrowRight className="h-4 w-4" />
              </Link>
            </FadeInSection>
          </div>

          <div className="min-w-0">
            <FadeInSection delay={0.3} className="relative hidden h-full w-full flex-col items-stretch lg:flex">
              <div className="relative h-[360px] w-full overflow-hidden rounded-t-2xl bg-primary-50/60">
                <div className="pointer-events-none absolute inset-0 translate-x-8 translate-y-8 rounded-full bg-primary-200/40 blur-3xl" />
                <div className="pointer-events-none absolute inset-0 -translate-x-8 -translate-y-8 rounded-full bg-gold-200/30 blur-3xl" />
                <ImageWithLoader
                  src={PROFILE_IMAGE_URL}
                  alt="Santri Ma'had Asy-Syakiroh"
                  showSpinner
                  skeletonClassName="bg-primary-100/80 text-primary-600"
                  wrapperClassName="absolute inset-0 z-10 h-full w-full"
                  className="h-full w-full object-cover object-top drop-shadow-[0_20px_50px_rgba(0,0,0,0.2)] transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="h-[100px] w-full rounded-b-2xl border border-primary-700/50 bg-primary-800 px-2 py-2 shadow-xl">
                <div className="grid grid-cols-3 gap-1 divide-x divide-primary-700/50 text-center">
                  <div className="flex flex-col items-center px-1"><BookOpen className="mb-2 h-5 w-5 text-gold-400" /><h4 className="mb-0.5 text-lg font-bold text-white">10+</h4><p className="text-[8px] font-bold uppercase leading-tight tracking-wider text-gray-300">Program Pendidikan</p></div>
                  <div className="flex flex-col items-center px-1"><Users className="mb-2 h-5 w-5 text-gold-400" /><h4 className="mb-0.5 text-lg font-bold text-white">2</h4><p className="text-[8px] font-bold uppercase leading-tight tracking-wider text-gray-300">Unit Asrama</p></div>
                  <div className="flex flex-col items-center px-1"><Award className="mb-2 h-5 w-5 text-gold-400" /><h4 className="mb-0.5 text-lg font-bold text-white">1758</h4><p className="text-[8px] font-bold uppercase leading-tight tracking-wider text-gray-300">Sejarah Buntet</p></div>
                </div>
              </div>
            </FadeInSection>

            <div className="mt-8 grid grid-cols-2 items-start gap-3 lg:mt-8 lg:gap-3">
              {pillars.map(({ icon: Icon, title, desc }, index) => (
                <FadeInSection key={title} delay={0.2 + index * 0.1}>
                  <div className="group h-full rounded-2xl border border-gray-100 bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg sm:p-4 lg:p-3.5">
                    <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-primary-50 transition-colors group-hover:bg-primary-100 sm:h-10 sm:w-10 lg:mb-2 lg:h-8 lg:w-8"><Icon className="h-4 w-4 text-primary-700 sm:h-5 sm:w-5 lg:h-4 lg:w-4" /></div>
                    <h3 className="text-sm font-bold leading-snug text-primary-800 sm:text-base lg:text-xs lg:font-semibold">{title}</h3>
                    <p className="mt-1.5 text-[11px] leading-snug text-gray-500 sm:text-xs lg:mt-1.5 lg:text-[11px] lg:leading-snug">{desc}</p>
                  </div>
                </FadeInSection>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
