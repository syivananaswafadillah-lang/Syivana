import { motion } from "motion/react";
import { SKILLS_DATA } from "../constants/portfolioData";
import { BrainCircuit, BookMarked, Settings, Compass } from "lucide-react";

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  // Associate categories with unique aesthetic icons
  const categoryIcons = [BrainCircuit, BookMarked, Settings, Compass];

  return (
    <section id="skills" className="py-24 relative bg-[#0D0D0E]">
      {/* Decorative ambient lighting elements */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Technical Stack
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Keahlian & Kompetensi
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-sm text-gray-400 font-sans">
            Rangkuman tumpukan teknologi dan alat yang aktif saya gunakan untuk riset akademis maupun proyek rekayasa perangkat lunak.
          </p>
        </div>

        {/* Categories Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {SKILLS_DATA.map((category, catIdx) => {
            const Icon = categoryIcons[catIdx % categoryIcons.length];
            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="p-6 rounded-2xl bg-gray-900/40 border border-gray-850 hover:border-indigo-500/30 hover:bg-gray-900/60 transition-all duration-300 glow-effect"
              >
                {/* Category Header */}
                <div className="flex items-center space-x-3.5 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold font-display text-white tracking-tight">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Level Items */}
                <div className="space-y-4">
                  {category.skills.map((skill, sIdx) => {
                    // Match level string to custom progress width percentage
                    let levelPercent = "75%";
                    let levelColor = "from-indigo-500 to-cyan-500";
                    if (skill.level === "Expert") {
                      levelPercent = "95%";
                      levelColor = "from-indigo-500 to-cyan-400";
                    } else if (skill.level === "Advanced") {
                      levelPercent = "85%";
                      levelColor = "from-indigo-500/80 to-cyan-500/80";
                    } else if (skill.level === "Intermediate") {
                      levelPercent = "65%";
                      levelColor = "from-cyan-600/70 to-cyan-500/70";
                    } else {
                      levelPercent = "45%";
                      levelColor = "from-gray-600 to-gray-500";
                    }

                    return (
                      <div key={sIdx} className="group/item">
                        {/* Skill Label & text description */}
                        <div className="flex justify-between items-center text-xs mb-1.5 font-mono">
                          <span className="font-semibold text-gray-200 group-hover/item:text-indigo-400 transition-colors duration-150">
                            {skill.name}
                          </span>
                          <span className="text-gray-400 text-[10px] font-medium tracking-wide">
                            {skill.level}
                          </span>
                        </div>

                        {/* Progress meter bar */}
                        <div className="h-2 w-full bg-gray-950 rounded-full overflow-hidden border border-gray-900">
                          <motion.div
                            className={`h-full rounded-full bg-gradient-to-r ${levelColor}`}
                            initial={{ width: 0 }}
                            whileInView={{ width: levelPercent }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: "easeOut", delay: 0.1 * sIdx }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

              </motion.div>
            );
          })}
        </motion.div>

        {/* Small descriptive alert tag below */}
        <div className="mt-12 p-4 rounded-xl bg-gray-900/20 border border-gray-850/50 text-center max-w-2xl mx-auto">
          <p className="text-xs text-gray-500 font-mono">
            💡 <span className="text-gray-400">Pernyataan Kompetensi</span>: Penggolongan level keahlian ditentukan berdasarkan jam terbang pengerjaan proyek riil serta kedalaman pemahaman teoretis dalam kurikulum universitas.
          </p>
        </div>

      </div>
    </section>
  );
}
