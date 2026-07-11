import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROJECTS_DATA } from "../constants/portfolioData";
import { ProjectItem } from "../types";
import { Github, Globe, ExternalLink, Filter, Code2, Sparkles, Award, ArrowRight, X } from "lucide-react";

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = ["All", "Web App", "Backend", "UI/UX Design", "AI/Data Science"];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (activeCategory === "All") return true;
    return project.category === activeCategory;
  });

  return (
    <section id="projects" className="py-24 relative bg-[#0D0D0E]">
      {/* Backdrops */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            My Portfolio
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Portofolio Proyek Terpilih
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-sm text-gray-400 font-sans">
            Menampilkan karya rekayasa perangkat lunak terbaik saya, mulai dari sistem kecerdasan buatan, portal akademis, hingga desain sistem UI yang estetis.
          </p>
        </div>

        {/* Categories Tab Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-16 max-w-3xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 border flex items-center space-x-1.5 cursor-pointer ${
                activeCategory === category
                  ? "bg-gradient-to-r from-indigo-500 to-cyan-400 text-slate-950 border-transparent shadow-md shadow-indigo-500/10"
                  : "border-gray-800 bg-gray-900/40 text-gray-400 hover:text-white hover:bg-gray-800/30"
              }`}
            >
              <span>{category}</span>
            </button>
          ))}
        </div>

        {/* Project Grid Layout */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                className="group p-5 rounded-2xl bg-gray-900/35 border border-gray-850 hover:border-indigo-500/30 hover:bg-gray-900/60 transition-all duration-300 flex flex-col justify-between glow-effect relative overflow-hidden"
              >
                
                {/* Visual Image Preview */}
                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-gray-950 border border-gray-800/50">
                  {/* Category Pill Tag */}
                  <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-lg bg-gray-950/80 backdrop-blur-md border border-gray-800 text-[10px] font-mono font-bold tracking-wider text-indigo-400 uppercase">
                    {project.category}
                  </span>

                  {project.featured && (
                    <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-lg bg-indigo-500 text-slate-950 text-[10px] font-mono font-bold tracking-wider uppercase flex items-center">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Unggulan
                    </span>
                  )}

                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://picsum.photos/seed/code/800/450";
                    }}
                  />
                  
                  {/* Subtle Dark Blur Overlay on Hover */}
                  <div className="absolute inset-0 bg-gray-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2 rounded-xl bg-white text-slate-950 font-bold text-xs shadow-lg flex items-center space-x-1.5 transform translate-y-3 group-hover:translate-y-0 transition-all duration-300 cursor-pointer"
                    >
                      <span>Lihat Detail</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Info Metadata */}
                <div className="mt-5 flex-grow">
                  <h3 className="text-lg font-bold font-display text-white group-hover:text-indigo-400 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-400 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Pills & Action buttons */}
                <div className="mt-6 pt-5 border-t border-gray-800/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  {/* Stack */}
                  <div className="flex flex-wrap gap-1.5 max-w-[70%]">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-gray-950/80 border border-gray-850 text-[10px] font-mono text-gray-400"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="text-[10px] font-mono text-indigo-400 font-semibold self-center">
                        +{project.techStack.length - 3} lagi
                      </span>
                    )}
                  </div>

                  {/* Icon Links */}
                  <div className="flex items-center space-x-2 self-end sm:self-auto">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-gray-950 border border-gray-850 text-gray-400 hover:text-white hover:border-gray-600 transition-colors"
                        title="View Code on GitHub"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-gray-950 border border-gray-850 text-indigo-400 hover:text-indigo-300 hover:border-indigo-500/30 transition-colors"
                        title="View Live Site"
                      >
                        <Globe className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* PROJECT DETAIL MODAL POPUP */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="relative bg-[#161618] border border-white/5 rounded-2xl w-full max-w-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col glow-effect"
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 30 }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              >
                {/* Modal Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 p-2 rounded-full bg-gray-950/70 hover:bg-gray-900 border border-gray-800 text-gray-400 hover:text-white transition-all cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Banner Image inside Modal */}
                <div className="relative aspect-video w-full bg-gray-950 border-b border-gray-850">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://picsum.photos/seed/code/800/450";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#161618] to-transparent"></div>
                  <div className="absolute bottom-4 left-6">
                    <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 backdrop-blur-md border border-indigo-500/30 text-xs font-mono font-bold text-indigo-400 uppercase">
                      {selectedProject.category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mt-2.5">
                      {selectedProject.title}
                    </h3>
                  </div>
                </div>

                {/* Scrollable Content */}
                <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-grow">
                  
                  {/* Full Narrative */}
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase text-indigo-400 tracking-wider">Deskripsi Proyek</h4>
                    <p className="mt-2 text-sm sm:text-base text-gray-300 leading-relaxed">
                      {selectedProject.longDescription || selectedProject.description}
                    </p>
                  </div>

                  {/* Highlights and Achievements */}
                  {selectedProject.achievements && selectedProject.achievements.length > 0 && (
                    <div className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/20">
                      <div className="flex items-center space-x-2 text-indigo-400 mb-2.5">
                        <Award className="w-5 h-5" />
                        <h4 className="text-xs font-mono font-bold uppercase tracking-wider">Pencapaian Kunci</h4>
                      </div>
                      <ul className="space-y-1.5 text-xs text-gray-300 pl-4 list-disc font-sans leading-relaxed">
                        {selectedProject.achievements.map((item, idx) => (
                          <li key={idx} className="marker:text-indigo-400">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies Used Grid */}
                  <div>
                    <h4 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-wider">Tumpukan Teknologi</h4>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {selectedProject.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-xl bg-gray-950 border border-gray-800 text-xs font-mono text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Modal Footer Links */}
                <div className="p-5 border-t border-gray-800 bg-gray-950 flex items-center justify-between">
                  <div className="text-xs text-gray-500 font-mono">
                    ID_PROJECT: {selectedProject.id}
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-xl bg-gray-900 border border-gray-800 hover:border-gray-700 text-xs font-bold text-gray-300 flex items-center space-x-1.5 transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>Source Code</span>
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-400 to-cyan-400 text-slate-950 font-bold text-xs flex items-center space-x-1.5 shadow-md shadow-indigo-500/10 hover:shadow-indigo-500/25 transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Demo Web</span>
                      </a>
                    )}
                  </div>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
