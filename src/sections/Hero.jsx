import { ArrowRight, BookOpen, Building2, Info, Users } from "lucide-react";
import { motion } from "framer-motion";

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

const heroFacts = [
  { icon: Building2, label: "Asrama Putra & Putri", value: "Asy-Syakiroh 1 & 2" },
  { icon: BookOpen, label: "Pendidikan Terintegrasi", value: "Ngaji dan sekolah formal" },
  { icon: Users, label: "Naungan", value: "YLPI Pondok Buntet Pesantren" },
];

function HeroFacts() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-3">
      {heroFacts.map(({ icon: Icon, label, value }) => (
        <div
          key={label}
          className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-left backdrop-blur-sm"
        >
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gold-500/15 text-gold-300">
            <Icon className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/50">{label}</p>
            <p className="truncate text-xs font-semibold text-white/90">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

function HeroCopy({ mobile = false }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={mobile
        ? "relative z-20 w-full max-w-sm overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-primary-950/75 to-primary-900/70 p-5 text-center shadow-[0_10px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:p-7"
        : "relative z-30 flex flex-col items-center justify-center text-center lg:col-span-6 lg:py-8"}
    >
      <motion.div variants={fadeUp} className={mobile ? "mb-4" : "mb-6"}>
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-300 sm:text-sm">
          Ma&apos;had Asy-Syakiroh Buntet Pesantren
        </p>
      </motion.div>

      <motion.h1
        variants={fadeUp}
        className={mobile
          ? "text-[21px] font-extrabold leading-[1.1] tracking-tight text-white sm:text-[26px]"
          : "max-w-3xl text-3xl font-black leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)] sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl"}
      >
        Tempat Bertumbuh dalam Ilmu, Adab, dan Akhlak.
      </motion.h1>

      <motion.p
        variants={fadeUp}
        className={mobile
          ? "mt-4 text-[11px] font-medium leading-relaxed text-white/75"
          : "mt-6 max-w-2xl text-xs font-medium leading-relaxed text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] sm:text-sm md:text-base"}
      >
        Ma&apos;had Asy-Syakiroh 1 &amp; 2 merupakan unit asrama putra dan putri di bawah naungan
        Yayasan Lembaga Pendidikan Islam Pondok Buntet Pesantren, Cirebon. Santri mendalami
        ilmu agama, membiasakan ibadah harian, dan menempuh pendidikan formal dalam lingkungan
        pesantren yang saling menjaga.
      </motion.p>

      <motion.div variants={fadeUp} className="mt-6 flex w-full flex-col justify-center gap-3 sm:flex-row">
        <a
          href="#profil"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gold-500 px-6 py-3.5 text-sm font-bold text-primary-950 shadow-lg shadow-gold-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-400"
        >
          Kenali Ma&apos;had
          <ArrowRight className="h-4 w-4" />
        </a>
        <a
          href="#program"
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20"
        >
          <Info className="h-4 w-4" />
          Lihat Program Pendidikan
        </a>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-6 w-full">
        <HeroFacts />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-screen w-full flex-col justify-center overflow-hidden bg-islamic pt-20 md:pt-24 lg:min-h-[90vh]">
      <div className="relative z-20 flex w-full justify-center px-2 pb-10 pt-5 lg:hidden">
        <div className="flex w-full max-w-sm flex-col items-center gap-5">
          <div className="flex items-end justify-center gap-3">
            <img src="/nyai.png" alt="Nyai Pengasuh" className="h-auto w-[112px] object-contain drop-shadow-2xl sm:w-[130px]" />
            <img src="/abah.png" alt="Abah Pengasuh" className="h-auto w-[110px] object-contain drop-shadow-2xl sm:w-[128px]" onError={(e) => { e.currentTarget.src = "/santri.png"; }} />
          </div>
          <HeroCopy mobile />
        </div>
      </div>

      <div className="relative z-10 mx-auto hidden w-full max-w-[1440px] flex-1 items-center px-4 sm:px-6 lg:flex lg:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-0 lg:grid-cols-12 lg:gap-4">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }} className="relative z-20 hidden items-center justify-start lg:col-span-3 lg:flex">
            <img src="/nyai.png" alt="Nyai Pengasuh" className="h-[300px] w-auto object-contain drop-shadow-2xl md:h-[400px] lg:h-[550px] xl:h-[650px] lg:-translate-y-6" />
          </motion.div>

          <HeroCopy />

          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }} className="relative z-20 hidden items-center justify-end lg:col-span-3 lg:flex">
            <img src="/abah.png" alt="Abah Pengasuh" className="h-[300px] w-auto object-contain drop-shadow-2xl md:h-[400px] lg:h-[550px] xl:h-[650px] lg:-translate-y-6" onError={(e) => { e.currentTarget.src = "/santri.png"; }} />
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-8 w-full translate-y-1 fill-white md:h-16">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
