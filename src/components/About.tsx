import { motion } from "motion/react";
import { PERSONAL_INFO, ACHIEVEMENTS_DATA } from "../constants/portfolioData";
import { BookOpen, Award, Target, Cpu, CheckCircle } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  const pillars = [
    {
      icon: Cpu,
      title: "Clean Architecture",
      description: "Writing highly-optimized, testable, and modular code aligned with modern backend paradigms.",
    },
    {
      icon: Target,
      title: "Problem Solver",
      description: "Eager to break down highly complex mathematical and logical hurdles into performant code.",
    },
    {
      icon: Award,
      title: "UI/UX Obsessed",
      description: "Believer in visual and functional perfection. High standards of padding, typography, and motion.",
    },
  ];

  return (
    <section id="about" className="py-24 relative bg-[#0D0D0E]">
      {/* Decorative Blur Blob */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            About Me
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Pendidikan & Latar Belakang
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full"></div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Bio and Pillars Column */}
          <motion.div
            className="lg:col-span-7 space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-semibold font-display text-white">
                Mahasiswa Informatika yang Berdedikasi tinggi.
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {PERSONAL_INFO.detailedBio}
              </p>
              <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-400 font-mono">
                <span className="flex items-center text-indigo-400">
                  <CheckCircle className="w-4 h-4 mr-1.5" />
                  GPA: 3.91
                </span>
                <span className="flex items-center text-indigo-400">
                  <CheckCircle className="w-4 h-4 mr-1.5" />
                  Full-Stack Native
                </span>
                <span className="flex items-center text-indigo-400">
                  <CheckCircle className="w-4 h-4 mr-1.5" />
                  Cloud Practitioner
                </span>
              </div>
            </motion.div>

            {/* Core Values Pillars */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {pillars.map((pillar, index) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={index}
                    className="p-5 rounded-2xl bg-gray-900/40 border border-gray-800/60 hover:border-indigo-500/30 hover:bg-gray-900/80 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-slate-950 transition-all duration-300 mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold font-display text-white group-hover:text-indigo-400 transition-colors">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-xs text-gray-400 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Education & Achievements Column */}
          <motion.div
            className="lg:col-span-5 space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {/* Education Box */}
            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl bg-[#161618] border border-white/5 shadow-xl glow-effect"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-mono text-indigo-400 tracking-wider uppercase font-bold">Pendidikan</h4>
                  <p className="text-xs text-gray-400">Formal Academic Journey</p>
                </div>
              </div>

              <div className="relative border-l border-gray-800 pl-5 ml-2.5 space-y-6">
                {/* Milestone 1 */}
                <div className="relative">
                  <span className="absolute -left-[25.5px] top-1.5 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-indigo-500/20"></span>
                  <span className="text-[11px] font-mono font-semibold text-indigo-400">2023 - Present</span>
                  <h5 className="text-sm font-bold text-white mt-1">S1 Teknik Informatika (Informatics)</h5>
                  <p className="text-xs text-gray-400 font-medium">{PERSONAL_INFO.university}</p>
                  <p className="text-xs text-gray-500 mt-1.5 leading-relaxed">
                    Focusing on algorithm complexity analysis, relational and cloud databases, and software design systems. Active committee member of informatics organizations.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Achievements List */}
            <motion.div
              variants={itemVariants}
              className="p-6 rounded-2xl bg-[#161618] border border-white/5 shadow-xl"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center border border-cyan-500/20">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-mono text-cyan-400 tracking-wider uppercase font-bold">Prestasi & Sertifikasi</h4>
                  <p className="text-xs text-gray-400">Notable Milestones</p>
                </div>
              </div>

              <div className="space-y-4">
                {ACHIEVEMENTS_DATA.map((ach, idx) => (
                  <div key={idx} className="group border-b border-gray-800/50 pb-3 last:border-none last:pb-0">
                    <div className="flex items-start justify-between">
                      <h5 className="text-xs font-bold text-white group-hover:text-indigo-400 transition-colors">
                        {ach.title}
                      </h5>
                      <span className="text-[10px] font-mono text-gray-500 ml-2 font-semibold">{ach.year}</span>
                    </div>
                    <p className="text-[11px] text-gray-400 font-medium">{ach.issuer}</p>
                    <p className="text-[10px] text-gray-500 mt-1 leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
