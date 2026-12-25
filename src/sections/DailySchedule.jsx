import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { FadeInSection } from "../components/FadeInSection";

const schedule = [
  { time: "04.00", activity: "Bangun Tidur", category: "daily" },
  { time: "04.30", activity: "Subuh Berjamaah & Dzikir", category: "ibadah" },
  { time: "05.30", activity: "Pengajian Al-Qur'an", category: "quran" },
  { time: "06.30", activity: "Persiapan Sekolah", category: "formal" },
  {
    time: "07.00",
    activity: "Sekolah",
    category: "formal",
    span: "07.00 – 13.00",
  },
  { time: "13.30", activity: "Makan Siang", category: "daily" },
  { time: "15.30", activity: "Ashar Berjamaah", category: "ibadah" },
  { time: "16.00", activity: "Pengajian Al-Qur'an", category: "quran" },
  { time: "17.00", activity: "Piket", category: "daily" },
  { time: "17.30", activity: "Makan Sore", category: "daily" },
  { time: "18.00", activity: "Maghrib Berjamaah", category: "ibadah" },
  { time: "18.30", activity: "Kitab Bandongan", category: "quran" },
  { time: "19.00", activity: "Isya Berjamaah", category: "ibadah" },
  { time: "20.00", activity: "Diniyah", category: "quran" },
  { time: "21.30", activity: "Belajar Malam", category: "formal" },
  { time: "22.00", activity: "Istirahat", category: "daily" },
];

const categoryConfig = {
  ibadah: {
    dot: "bg-primary-500",
    line: "bg-primary-200",
    badge: "bg-primary-50 text-primary-700 ring-1 ring-primary-500/20",
    label: "Ibadah",
    emoji: "🕌",
  },
  quran: {
    dot: "bg-gold-500",
    line: "bg-gold-200",
    badge: "bg-amber-50 text-amber-700 ring-1 ring-amber-500/20",
    label: "Qur'an & Kitab",
    emoji: "📖",
  },
  formal: {
    dot: "bg-blue-500",
    line: "bg-blue-200",
    badge: "bg-blue-50 text-blue-700 ring-1 ring-blue-500/20",
    label: "Pendidikan",
    emoji: "🏫",
  },
  daily: {
    dot: "bg-slate-400",
    line: "bg-slate-200",
    badge: "bg-slate-50 text-slate-600 ring-1 ring-slate-500/15",
    label: "Kegiatan Harian",
    emoji: "🌿",
  },
};

const weeklyActivities = [
  { day: "Selasa", title: "Bahtsul Masail", desc: "Kajian dan musyawarah kitab untuk memperdalam pemahaman hukum Islam." },
  { day: "Kamis", title: "Sholawat & Khitobah", desc: "Pembacaan Sholawat Barzanji, latihan pidato, dan nadhoman." },
  { day: "Jum'at", title: "Ro'an & Pengembangan Bakat", desc: "Kerja bakti, ziarah kubur, latihan qiro'ah, kaligrafi, serta olahraga." },
];

const annualActivities = [
  "Haul sesepuh Buntet",
  "Khotmil Qur'an dan Akhirussanah",
  "Ziarah Walisongo",
  "Ngaji Pasaran Ramadhan",
  "Seminar dan pelatihan santri",
  "Perlombaan antar santri",
  "Maulid Nabi Muhammad SAW",
  "Qishotul Mi'raj",
  "Hari Santri Nasional",
];

function TimelineItem({ item, isLast }) {
  const cfg = categoryConfig[item.category];
  return (
    <div className="relative flex gap-4 group/item">
      {/* Time */}
      <div className="w-14 flex-shrink-0 text-right pt-3.5">
        <span className="text-xs font-bold text-gray-400 group-hover/item:text-primary-600 transition-colors tabular-nums">
          {item.span ? item.span.split("–")[0].trim() : item.time}
        </span>
      </div>

      {/* Timeline track */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className={`w-2.5 h-2.5 rounded-full mt-3.5 flex-shrink-0 z-10 transition-transform duration-300 group-hover/item:scale-125 ${cfg.dot}`}
        />
        {!isLast && (
          <div
            className={`w-0.5 flex-1 min-h-4 mt-1 rounded-full ${cfg.line}`}
          />
        )}
      </div>

      {/* Card */}
      <div className="flex-1 pb-3">
        <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 md:px-5 md:py-3.5 shadow-card group-hover/item:shadow-card-hover group-hover/item:border-primary-200 group-hover/item:-translate-y-0.5 transition-all duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-gray-800 text-sm group-hover/item:text-primary-900 transition-colors">
                {item.activity}
              </span>
              {item.span && (
                <span className="text-[10px] font-medium text-gray-400 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-md ">
                  {item.span}
                </span>
              )}
            </div>
            <span
              className={`inline-flex w-fit items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full ring-inset ${cfg.badge}`}
            >
              {cfg.emoji} {cfg.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DailySchedule() {
  const [activeScheduleTab, setActiveScheduleTab] = useState("daily");
  const half = Math.ceil(schedule.length / 2);
  const leftCol = schedule.slice(0, half);
  const rightCol = schedule.slice(half);

  return (
    <section id="kegiatan" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInSection delay={0.1}>
          {/* header */}
          <div className="text-center mb-4 md:mb-6">
            <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-700 text-[10px] sm:text-[11px] lg:text-sm font-semibold uppercase tracking-wider rounded-full mb-4 ring-1 ring-inset ring-primary-500/15">
              Kegiatan Harian
            </span>
            <h2 className="section-title">Jadwal Santri</h2>
            <p className="section-desc section-copy text-gray-500 mt-3 max-w-2xl mx-auto">
              Setiap hari dirancang penuh makna — seimbang antara ibadah, ilmu,
              dan istirahat.
            </p>

            <div className="mt-5 inline-flex max-w-full gap-1 rounded-full border border-gray-200 bg-gray-50 p-1" role="tablist" aria-label="Periode jadwal santri">
              {[
                ["daily", "Harian"],
                ["weekly", "Mingguan"],
                ["annual", "Tahunan"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  role="tab"
                  aria-selected={activeScheduleTab === value}
                  onClick={() => setActiveScheduleTab(value)}
                  className={`rounded-full px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors sm:px-4 ${activeScheduleTab === value ? "bg-primary-700 text-white shadow-sm" : "text-gray-500 hover:bg-white hover:text-primary-700"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

        </FadeInSection>

        {/* ── Timeline grid */}
        {activeScheduleTab === "daily" && (
        <>
        <div className="mb-6 flex flex-col gap-3 border-b border-primary-100 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-wider text-primary-600 sm:text-[11px]">Rutinitas Santri</span>
            <h3 className="section-subheading mt-2 text-gray-900">Kegiatan Harian</h3>
          </div>
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5 text-[11px] font-semibold text-primary-700">
            <Clock3 className="h-3.5 w-3.5" />
            {schedule.length} waktu kegiatan
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 lg:gap-x-16">
          {/* Left column */}
          <div>
            {leftCol.map((item, i) => (
              <FadeInSection key={`${item.time}-${item.activity}`} delay={0.1 + i * 0.05}>
                <TimelineItem
                  item={item}
                  isLast={i === leftCol.length - 1}
                />
              </FadeInSection>
            ))}
          </div>

          {/* Right column */}
          <div>
            {rightCol.map((item, i) => (
              <FadeInSection key={`${item.time}-${item.activity}`} delay={0.3 + i * 0.05}>
                <TimelineItem
                  item={item}
                  isLast={i === rightCol.length - 1}
                />
              </FadeInSection>
            ))}
          </div>
        </div>
        </>
        )}

        {activeScheduleTab !== "daily" && <FadeInSection delay={0.5}>
          <div className="mt-14 grid grid-cols-1 gap-8">
            {activeScheduleTab === "weekly" && <div>
              <div className="mb-5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-primary-600">Ritme Kebersamaan</span>
                <h3 className="section-subheading mt-2 text-gray-900">Kegiatan Mingguan</h3>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {weeklyActivities.map((item) => (
                  <div key={item.day} className="rounded-2xl border border-gray-200 bg-slate-50/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:bg-white hover:shadow-lg">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-gold-600">{item.day}</p>
                    <h4 className="mt-2 font-bold text-gray-900">{item.title}</h4>
                    <p className="section-card-copy mt-2 text-gray-500">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>}

            {activeScheduleTab === "annual" && <div>
              <div className="mb-6 flex flex-col gap-3 border-b border-primary-100 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-primary-600 sm:text-[11px]">Agenda Pesantren</span>
                  <h3 className="section-subheading mt-2 text-gray-900">Rangkaian Kegiatan Tahunan</h3>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-primary-50 px-3 py-1.5 text-[11px] font-semibold text-primary-700">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {annualActivities.length} agenda
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {annualActivities.map((activity, index) => (
                  <div key={activity} className="group relative overflow-hidden rounded-2xl border border-primary-100 bg-gradient-to-br from-white to-primary-50/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-700 text-white shadow-md shadow-primary-700/20 transition-transform duration-300 group-hover:scale-105">
                        <CalendarDays className="h-4 w-4" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary-300">Agenda {String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <p className="text-xs font-bold leading-snug text-gray-800 sm:text-sm">{activity}</p>
                    <div className="absolute -bottom-5 -right-5 h-16 w-16 rounded-full bg-gold-100/70 transition-transform duration-500 group-hover:scale-150" />
                  </div>
                ))}
              </div>
            </div>}
          </div>
        </FadeInSection>}

        <FadeInSection delay={0.6}>
          <p className="text-center text-xs text-gray-400 mt-8 font-medium">
            * Jadwal dapat berubah pada hari-hari tertentu, hari raya, dan
            kegiatan pesantren khusus.
          </p>
          <div className="text-center mt-6">
            <Link
              to="/daftar"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-700 text-white font-bold text-sm rounded-full hover:bg-primary-600 transition-all duration-300 shadow-lg shadow-primary-900/20 hover:-translate-y-0.5"
            >
              Tertarik? Daftar Sekarang <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeInSection>
      </div>
    </section>
  );
}
