import { ArrowRight, BookOpen, Building2, Info, Users } from "lucide-react";
import { motion } from "framer-motion";
import { SANTRI_IMAGE_URL } from "../constants/assets";
import ImageWithLoader from "../components/ImageWithLoader";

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

function HeroActions({ mobile = false }) {
  return (
    <motion.div
      variants={fadeUp}
      className={mobile
        ? "relative z-20 mt-3 grid w-full min-w-0 grid-cols-2 gap-2 max-[360px]:gap-1.5"
        : "mt-5 flex w-full flex-col justify-center gap-3 sm:flex-row md:mt-4 lg:mt-6"}
    >
      <a
        href="#profil"
        className={mobile ? "inline-flex min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl bg-gold-500 px-3 py-2 text-[clamp(0.625rem,2.9vw,0.75rem)] font-bold text-primary-950 shadow-lg shadow-gold-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-400 max-[360px]:gap-0.5 max-[360px]:px-2" : "inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gold-500 px-3 py-2.5 text-[clamp(0.65rem,1.2vw,0.75rem)] font-bold text-primary-950 shadow-lg shadow-gold-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-400 md:px-3 md:py-2.5 md:text-[clamp(0.65rem,1.2vw,0.75rem)] lg:gap-2 lg:px-6 lg:py-3.5 lg:text-sm"}
      >
        Kenali Ma&apos;had
        <ArrowRight className="h-4 w-4" />
      </a>
      <a
        href="#program"
        className={mobile ? "inline-flex min-w-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-[clamp(0.625rem,2.9vw,0.75rem)] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 max-[360px]:gap-0.5 max-[360px]:px-2" : "inline-flex items-center justify-center gap-1.5 rounded-2xl border border-white/20 bg-white/10 px-3 py-2.5 text-[clamp(0.65rem,1.2vw,0.75rem)] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 md:px-3 md:py-2.5 md:text-[clamp(0.65rem,1.2vw,0.75rem)] lg:gap-2 lg:px-6 lg:py-3.5 lg:text-sm"}
      >
        <Info className="h-4 w-4" />
        {mobile ? "Lihat Program" : "Lihat Program Pendidikan"}
      </a>
    </motion.div>
  );
}

function HeroCopy({ mobile = false, showActions = true }) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={mobile
        ? "relative z-20 flex min-w-0 flex-1 basis-0 flex-col pb-1 text-left"
        : "relative z-30 flex flex-col items-center justify-center text-center md:col-span-6 md:py-4 lg:py-8"}
    >
      <motion.div variants={fadeUp} className={mobile ? "mb-2" : "mb-6"}>
        <p className={mobile ? "max-w-full whitespace-nowrap text-[clamp(7.5px,2.3vw,10px)] font-bold uppercase leading-tight tracking-tight text-gold-300" : "text-xs font-bold uppercase tracking-[0.16em] text-gold-300 sm:text-sm md:text-[clamp(9px,1.2vw,11px)] lg:text-sm"}>
          Ma&apos;had Asy-Syakiroh Buntet Pesantren
        </p>
      </motion.div>

      <motion.h1
        variants={fadeUp}
        className={mobile
          ? "max-w-full text-[clamp(0.9375rem,4vw,1.25rem)] font-extrabold leading-[1.2] tracking-tight text-white max-[360px]:text-[0.875rem]"
          : "max-w-3xl text-3xl font-black leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.7)] sm:text-4xl md:max-w-[94%] md:text-[clamp(1.25rem,2.6vw,1.75rem)] lg:max-w-3xl lg:text-5xl xl:text-6xl"}
      >
        <span className="md:hidden">
          Tempat Bertumbuh dalam
          <br />
          Ilmu, Adab, dan Akhlak.
        </span>
        <span className="hidden md:inline">Tempat Bertumbuh dalam Ilmu, Adab, dan Akhlak.</span>
      </motion.h1>

      <motion.p
        variants={fadeUp}
        className={mobile
          ? "mt-2 max-w-full text-[clamp(0.6875rem,2.9vw,0.78rem)] font-medium leading-[1.35] text-white/90"
          : "mt-6 max-w-2xl text-xs font-medium leading-relaxed text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)] sm:text-sm md:max-w-[94%] md:text-[clamp(0.7rem,1.25vw,0.875rem)] lg:max-w-2xl lg:text-base"}
      >
        {mobile
          ? "Tempat santri mendalami ilmu agama, membiasakan ibadah harian, dan menempuh pendidikan formal."
          : "Ma'had Asy-Syakiroh 1 & 2 merupakan Asrama putra dan putri di bawah YLPI Pondok Buntet Pesantren, Cirebon. Tempat santri mendalami ilmu agama, ibadah harian, dan pendidikan formal."}
      </motion.p>

      {showActions && <HeroActions mobile={mobile} />}

      <motion.div variants={fadeUp} className={mobile ? "hidden" : "mt-6 hidden w-full lg:flex"}>
        <HeroFacts />
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section
      className="relative flex h-auto min-h-0 w-full flex-col justify-center overflow-hidden bg-islamic pb-6 pt-20 md:h-auto md:min-h-0 md:pb-12 md:pt-24 lg:min-h-[90vh] lg:pb-0"
    >
      <div className="relative z-20 w-full px-3 md:hidden sm:px-4">
        <div
          className="mx-auto flex min-w-0 w-full max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-[clamp(1.5rem,6.6vw,1.75rem)] border border-white/15 bg-white/[0.08] px-[clamp(1rem,4.2vw,1.25rem)] py-[clamp(0.875rem,3.8vw,1rem)] shadow-[0_18px_50px_rgba(4,57,43,0.2)] backdrop-blur-xl"
          style={{ width: "calc(100vw - 1.5rem)", maxWidth: "calc(100vw - 1.5rem)" }}
        >
          <div className="grid min-w-0 w-full grid-cols-[minmax(0,1fr)_35%] items-center gap-1.5 max-[360px]:grid-cols-[minmax(0,1fr)_30%]">
            <HeroCopy mobile showActions={false} />
            <div className="min-w-0 self-end pt-1">
              <ImageWithLoader
                src="/abah&nyai.png"
                alt="Abah dan Nyai Pengasuh"
                showSpinner
                skeletonClassName="bg-white/10 text-white rounded-xl"
                wrapperClassName="w-full min-h-[140px]"
                className="h-auto w-full object-contain object-bottom drop-shadow-2xl"
              />
            </div>
          </div>
          <HeroActions mobile />
        </div>
      </div>

      <div className="relative z-10 mx-auto hidden w-full max-w-[1440px] flex-1 items-center px-4 sm:px-6 md:flex md:px-8">
        <div className="grid w-full grid-cols-12 items-center gap-0 md:gap-4">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }} className="relative z-20 col-span-3 flex items-center justify-start">
            <ImageWithLoader
              src="/abah.png"
              alt="Abah Pengasuh"
              showSpinner
              skeletonClassName="bg-white/10 text-white rounded-2xl"
              wrapperClassName="w-full flex justify-start"
              className="h-[300px] w-auto -scale-x-100 object-contain drop-shadow-2xl md:h-[320px] lg:h-[550px] xl:h-[650px] lg:-translate-y-6"
              onError={(e) => { e.currentTarget.src = SANTRI_IMAGE_URL; }}
            />
          </motion.div>

          <HeroCopy />

          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2 }} className="relative z-20 col-span-3 flex items-center justify-end">
            <ImageWithLoader
              src="/nyai.png"
              alt="Nyai Pengasuh"
              showSpinner
              skeletonClassName="bg-white/10 text-white rounded-2xl"
              wrapperClassName="w-full flex justify-end"
              className="h-[300px] w-auto -scale-x-100 object-contain drop-shadow-2xl md:h-[320px] lg:h-[550px] xl:h-[650px] lg:-translate-y-6"
            />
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
