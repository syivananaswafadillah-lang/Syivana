import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { EXPERIENCE_DATA } from "../constants/portfolioData";
import { Briefcase, Users, Calendar, MapPin, ArrowRight } from "lucide-react";

export default function Experience() {
  const [filter, setFilter] = useState<"all" | "work" | "organization">("all");

  const filteredExperiences = EXPERIENCE_DATA.filter((exp) => {
    if (filter === "all") return true;
    return exp.type === filter;
  });

  return (
    <section id="experience" className="py-24 relative bg-[#0D0D0E]">
      {/* Decorative Grid backdrop overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#161618]/20 via-[#0D0D0E] to-[#0D0D0E] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Career Journey
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Pengalaman & Organisasi
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-sm text-gray-400 font-sans">
            Gabungan kontribusi profesional di industri, kepemimpinan organisasi kemahasiswaan, dan asisten akademik.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex items-center justify-center space-x-2 sm:space-x-3 mb-16">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 border cursor-pointer ${
              filter === "all"
                ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-slate-950 border-transparent shadow-md shadow-indigo-500/10"
                : "border-gray-800 bg-gray-900/40 text-gray-400 hover:text-white hover:bg-gray-800/30"
            }`}
          >
            Semua ({EXPERIENCE_DATA.length})
          </button>
          <button
            onClick={() => setFilter("work")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 border cursor-pointer ${
              filter === "work"
                ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-slate-950 border-transparent shadow-md shadow-indigo-500/10"
                : "border-gray-800 bg-gray-900/40 text-gray-400 hover:text-white hover:bg-gray-800/30"
            }`}
          >
            Magang / Industri ({EXPERIENCE_DATA.filter((e) => e.type === "work").length})
          </button>
          <button
            onClick={() => setFilter("organization")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 border cursor-pointer ${
              filter === "organization"
                ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-slate-950 border-transparent shadow-md shadow-indigo-500/10"
                : "border-gray-800 bg-gray-900/40 text-gray-400 hover:text-white hover:bg-gray-800/30"
            }`}
          >
            Organisasi & Lab ({EXPERIENCE_DATA.filter((e) => e.type === "organization").length})
          </button>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto relative pl-6 sm:pl-8 border-l border-gray-800">
          <AnimatePresence mode="popLayout">
            {filteredExperiences.map((exp, index) => {
              const isWork = exp.type === "work";
              return (
                <motion.div
                  key={exp.id}
                  layout
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  className="mb-12 last:mb-0 relative"
                >
                  {/* Floating timeline nodes */}
                  <span className={`absolute -left-[38px] sm:-left-[46px] top-1.5 w-6 sm:w-8 h-6 sm:h-8 rounded-xl border flex items-center justify-center shadow-lg ${
                    isWork
                      ? "bg-indigo-500 border-indigo-400 text-slate-950 shadow-indigo-500/10"
                      : "bg-gray-950 border-gray-800 text-cyan-400"
                  }`}>
                    {isWork ? <Briefcase className="w-3.5 h-3.5" /> : <Users className="w-3.5 h-3.5" />}
                  </span>

                  {/* Experience Card wrapper */}
                  <div className="p-6 rounded-2xl bg-gray-900/35 border border-gray-850 hover:border-indigo-500/30 hover:bg-gray-900/60 transition-all duration-300 glow-effect relative overflow-hidden group">
                    
                    {/* Top Accent Gradient Line */}
                    <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                    {/* Card Header metadata */}
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
                      <div>
                        <h3 className="text-lg font-bold font-display text-white group-hover:text-indigo-400 transition-colors duration-200">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-semibold text-gray-300 flex items-center mt-0.5">
                          {exp.organization}
                        </p>
                      </div>

                      {/* Period Badge */}
                      <span className="self-start md:self-auto inline-flex items-center space-x-1.5 px-3 py-1 rounded-xl bg-gray-950/60 border border-gray-800 text-xs font-mono font-medium text-indigo-400">
                        <Calendar className="w-3 h-3 text-indigo-400/75" />
                        <span>{exp.period}</span>
                      </span>
                    </div>

                    <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500 font-mono">
                      <span className="flex items-center">
                        <MapPin className="w-3.5 h-3.5 mr-1 text-gray-600" />
                        {exp.location}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-gray-950 border border-gray-800/40 capitalize text-[10px] tracking-wider text-gray-400">
                        {exp.type === "work" ? "Magang Kerja" : "Organisasi"}
                      </span>
                    </div>

                    {/* Bullet Points */}
                    <ul className="mt-5 space-y-3 pl-4 list-disc text-sm text-gray-400 leading-relaxed font-sans">
                      {exp.description.map((bullet, idx) => (
                        <li key={idx} className="marker:text-indigo-500/60">
                          {bullet}
                        </li>
                      ))}
                    </ul>

                    {/* Tech & Skills Badge Pill Containers */}
                    {exp.skills && (
                      <div className="mt-6 pt-5 border-t border-gray-800/50 flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg bg-gray-950 border border-gray-850 text-[10px] sm:text-xs font-mono font-medium text-gray-400 hover:text-indigo-400 hover:border-indigo-500/20 transition-all duration-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}

                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
