import { motion } from "motion/react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "../constants/portfolioData";
import { Github, Linkedin, Mail, ArrowUpRight, Download, FileText, Check, Sparkles } from "lucide-react";
import { useState } from "react";

export default function Hero() {
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadCV = () => {
    if (downloading || downloadSuccess) return;
    setDownloading(true);

    // Simulate modern download generation
    setTimeout(() => {
      setDownloading(false);
      setDownloadSuccess(true);
      
      // Real browser download of generated mock CV text file
      const cvText = `
=========================================
CURRICULUM VITAE - SYIVANA NASYWA FADILLAH
=========================================
Role: Full-Stack Web Developer & Backend Enthusiast
Website: ${window.location.origin}
Email: ${SOCIAL_LINKS.email}
LinkedIn: ${SOCIAL_LINKS.linkedin}
GitHub: ${SOCIAL_LINKS.github}

EDUCATION
-----------------------------------------
Padjadjaran University (UNPAD)
Bachelor of Computer Science / Informatics
Focus: Software Engineering, Database Systems, Cloud Computing

PROFESSIONAL EXPERIENCE
-----------------------------------------
- PT Telkom Indonesia | Full-Stack Developer Intern
- HMIF UNPAD | Head of Web Development Division
- UNPAD Informatics Lab | Computer Networks & Security Assistant

TECHNICAL STACK & SKILLS
-----------------------------------------
- Languages: TypeScript, JavaScript, Python, Go, PHP, HTML/CSS
- Frameworks: React.js, Next.js, Node.js, Express, Laravel, Tailwind CSS
- Cloud & Databases: PostgreSQL, MySQL, MongoDB, Docker, Git, GCP

Thank you for downloading my portfolio CV! Contact me at ${SOCIAL_LINKS.email} to collaborate.
      `;
      const blob = new Blob([cvText], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "CV_Syivana_Nasywa_Fadillah.txt";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      // Reset success status after a few seconds
      setTimeout(() => {
        setDownloadSuccess(false);
      }, 4000);
    }, 1500);
  };

  const handleScrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#0D0D0E]"
    >
      {/* Dynamic Background Decors */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse duration-5000"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none animate-pulse duration-7000"></div>
      
      {/* High-tech grid background overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0D0D0E]/50 to-[#0D0D0E] opacity-80 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.015)_1px,_transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Intro Text Column */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Pill */}
            <motion.div variants={itemVariants} className="inline-flex items-center justify-center lg:justify-start">
              <span className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-mono font-medium tracking-wide">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-ping"></span>
                <span>Available for Internships & Projects</span>
              </span>
            </motion.div>

            {/* Greeting */}
            <motion.p
              variants={itemVariants}
              className="mt-6 text-sm sm:text-base font-mono text-indigo-400 font-semibold tracking-wider uppercase"
            >
              Halo, Saya
            </motion.p>

            {/* Full Name */}
            <motion.h1
              variants={itemVariants}
              className="mt-2 text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-none"
            >
              {PERSONAL_INFO.fullName}
            </motion.h1>

            {/* Core Role Title */}
            <motion.h2
              variants={itemVariants}
              className="mt-4 text-xl sm:text-2xl md:text-3xl font-sans font-semibold bg-gradient-to-r from-indigo-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent leading-tight"
            >
              {PERSONAL_INFO.role}
            </motion.h2>

            {/* University Tag */}
            <motion.p
              variants={itemVariants}
              className="mt-3 text-sm sm:text-base text-gray-450 font-mono"
            >
              {PERSONAL_INFO.subRole} • <span className="text-white">{PERSONAL_INFO.university}</span>
            </motion.p>

            {/* Short value proposition sentence */}
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg text-gray-300 leading-relaxed font-sans"
            >
              {PERSONAL_INFO.bio}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={handleScrollToProjects}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-400 to-cyan-400 hover:from-indigo-500 hover:to-cyan-500 text-slate-950 font-bold text-base shadow-xl shadow-indigo-500/10 hover:shadow-indigo-500/25 transition-all duration-300 flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>View Portfolio</span>
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={handleDownloadCV}
                disabled={downloading}
                className={`w-full sm:w-auto px-6 py-3.5 rounded-xl border font-bold text-base transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer ${
                  downloadSuccess
                    ? "bg-indigo-500/10 border-indigo-500/50 text-indigo-400"
                    : "border-gray-700 bg-gray-900/30 hover:bg-gray-800/40 text-white hover:border-gray-500"
                }`}
              >
                {downloading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-indigo-400" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Generating CV...</span>
                  </>
                ) : downloadSuccess ? (
                  <>
                    <Check className="w-5 h-5 text-indigo-400" />
                    <span>CV Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 text-gray-400" />
                    <span>Download CV</span>
                  </>
                )}
              </button>
            </motion.div>

            {/* Social Network Links */}
            <motion.div
              variants={itemVariants}
              className="mt-10 flex items-center justify-center lg:justify-start space-x-4"
            >
              <div className="text-xs text-gray-500 font-mono tracking-wider uppercase mr-2">Hubungkan:</div>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-gray-900/60 border border-gray-800/80 hover:border-indigo-500/50 hover:bg-indigo-950/20 text-gray-400 hover:text-indigo-400 flex items-center justify-center transition-all duration-300 shadow-md"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-xl bg-gray-900/60 border border-gray-800/80 hover:border-indigo-500/50 hover:bg-indigo-950/20 text-gray-400 hover:text-indigo-400 flex items-center justify-center transition-all duration-300 shadow-md"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="w-10 h-10 rounded-xl bg-gray-900/60 border border-gray-800/80 hover:border-indigo-500/50 hover:bg-indigo-950/20 text-gray-400 hover:text-indigo-400 flex items-center justify-center transition-all duration-300 shadow-md"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </motion.div>
          </motion.div>

          {/* Visual Avatar Column */}
          <motion.div
            className="lg:col-span-5 flex justify-center items-center relative"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 60, damping: 20, delay: 0.4 }}
          >
            {/* Glowing background halo */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-cyan-500/10 rounded-full filter blur-2xl transform scale-110 pointer-events-none animate-pulse duration-3000"></div>

            {/* Double-layered design border frame */}
            <div className="relative p-3 rounded-3xl bg-[#161618] border border-white/5 shadow-2xl backdrop-blur-md max-w-sm sm:max-w-md w-full glow-effect">
              {/* Corner brackets */}
              <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-indigo-500/45 rounded-tl-md"></div>
              <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-indigo-500/45 rounded-tr-md"></div>
              <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-indigo-500/45 rounded-bl-md"></div>
              <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-indigo-500/45 rounded-br-md"></div>

              {/* Real profile image using avatar URL with fail fallback */}
              <div className="aspect-square w-full rounded-2xl overflow-hidden bg-gray-950 relative border border-gray-800/60 flex items-center justify-center">
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.fullName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  onError={(e) => {
                    // Fallback if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.src = "https://picsum.photos/seed/developer/600/600";
                  }}
                />

                {/* Overlaid Tech Info Badge */}
                <div className="absolute bottom-4 left-4 right-4 py-2.5 px-4 bg-gray-950/80 backdrop-blur-md border border-gray-800/60 rounded-xl flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
                    <span className="text-[11px] font-mono font-bold tracking-wider text-gray-300 uppercase">
                      SYS_STATUS: ONLINE
                    </span>
                  </div>
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                </div>
              </div>
            </div>

            {/* Abstract floating card accents */}
            <div className="absolute -top-4 -right-2 p-3 bg-gray-900/95 border border-gray-800 rounded-xl shadow-xl flex items-center space-x-2.5 max-w-[170px] pointer-events-none transform rotate-3 hover:rotate-0 transition-transform duration-300 hidden sm:flex">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
                <FileText className="w-4.5 h-4.5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">GPA / IPK</span>
                <span className="text-xs font-bold text-white">3.91 / 4.00</span>
              </div>
            </div>
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}
