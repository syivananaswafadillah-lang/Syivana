import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { SOCIAL_LINKS } from "../constants/portfolioData";
import { Mail, Github, Linkedin, FileText, Send, CheckCircle2, MessageSquare, Trash2, Calendar } from "lucide-react";

interface LocalMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  timestamp: string;
}

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [localMessages, setLocalMessages] = useState<LocalMessage[]>([]);

  // Load existing user-submitted messages from localStorage on load
  useEffect(() => {
    try {
      const saved = localStorage.getItem("syivana_portfolio_messages");
      if (saved) {
        setLocalMessages(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      return;
    }

    setStatus("submitting");

    // Simulate database write
    setTimeout(() => {
      const newMessage: LocalMessage = {
        id: "msg-" + Date.now(),
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: new Date().toLocaleDateString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      const updatedMessages = [newMessage, ...localMessages];
      setLocalMessages(updatedMessages);
      localStorage.setItem("syivana_portfolio_messages", JSON.stringify(updatedMessages));

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });

      // Reset success message state back to normal after some time
      setTimeout(() => {
        setStatus("idle");
      }, 5000);
    }, 1200);
  };

  const handleDeleteMessage = (id: string) => {
    const filtered = localMessages.filter((m) => m.id !== id);
    setLocalMessages(filtered);
    localStorage.setItem("syivana_portfolio_messages", JSON.stringify(filtered));
  };

  return (
    <section id="contact" className="py-24 relative bg-[#0D0D0E]">
      {/* Dynamic background lighting */}
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            Get In Touch
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
            Kontak & Hubungi Saya
          </h2>
          <div className="mt-2 w-16 h-1 bg-gradient-to-r from-indigo-500 to-cyan-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-sm text-gray-400 font-sans">
            Apakah Anda memiliki proyek menarik, tawaran magang, kolaborasi riset, atau sekadar ingin menyapa? Kirimkan pesan sekarang!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Quick Access Channels Column */}
          <div className="lg:col-span-5 space-y-8">
            <h3 className="text-lg font-bold font-display text-white">
              Saluran Komunikasi Utama
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Saya sangat responsif melalui platform di bawah ini. Jangan ragu untuk mendownload salinan CV saya atau menavigasi kode-kode proyek saya di GitHub.
            </p>

            {/* Visual Social Card Grid */}
            <div className="space-y-4">
              
              {/* Email */}
              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="flex items-center space-x-4 p-4 rounded-xl bg-gray-900/40 border border-gray-850 hover:border-indigo-500/30 hover:bg-gray-900/80 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-slate-950 transition-all duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex-grow">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider font-semibold">Email Utama</span>
                  <p className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {SOCIAL_LINKS.email}
                  </p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-4 p-4 rounded-xl bg-gray-900/40 border border-gray-855 hover:border-indigo-500/30 hover:bg-gray-900/80 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-slate-950 transition-all duration-300">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="flex-grow">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider font-semibold">LinkedIn Profesional</span>
                  <p className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                    Syivana Nasywa Fadillah
                  </p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-4 p-4 rounded-xl bg-gray-900/40 border border-gray-855 hover:border-indigo-500/30 hover:bg-gray-900/80 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-slate-950 transition-all duration-300">
                  <Github className="w-5 h-5" />
                </div>
                <div className="flex-grow">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider font-semibold">Kode Sumber & Repositori</span>
                  <p className="text-sm font-bold text-white group-hover:text-indigo-400 transition-colors">
                    @syivananaswa
                  </p>
                </div>
              </a>

            </div>

            {/* Notice label */}
            <div className="p-4 rounded-xl bg-gray-900/20 border border-gray-850/60 flex items-start space-x-3">
              <span className="text-indigo-400 mt-0.5">⚡</span>
              <p className="text-xs text-gray-500 leading-relaxed font-mono">
                Pesan yang Anda kirimkan melalui formulir di samping akan disimpan di penyimpanan sesi lokal Anda, mensimulasikan pencatatan database riil!
              </p>
            </div>

          </div>

          {/* Interactive Form Column */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#161618] border border-white/5 shadow-xl glow-effect">
              <h3 className="text-lg font-bold font-display text-white mb-6">
                Formulir Kirim Pesan
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name */}
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-xs font-mono font-bold text-gray-400 mb-1.5 uppercase">
                    Nama Anda *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama lengkap"
                    required
                    className="px-4 py-3 rounded-xl bg-gray-950 border border-gray-800 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-xs font-mono font-bold text-gray-400 mb-1.5 uppercase">
                    Email Anda *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alamat@email.com"
                    required
                    className="px-4 py-3 rounded-xl bg-gray-950 border border-gray-800 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col">
                  <label htmlFor="message" className="text-xs font-mono font-bold text-gray-400 mb-1.5 uppercase">
                    Isi Pesan *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tuliskan pesan Anda di sini..."
                    rows={4}
                    required
                    className="px-4 py-3 rounded-xl bg-gray-950 border border-gray-800 text-sm text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 transition-all resize-none"
                  />
                </div>

                {/* Error Banner */}
                {status === "error" && (
                  <div className="p-3 text-xs bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg">
                    ⚠️ Silakan lengkapi semua bidang yang bertanda bintang (*).
                  </div>
                )}

                {/* Submit Action */}
                <button
                  type="submit"
                  disabled={status === "submitting" || status === "success"}
                  className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg cursor-pointer ${
                    status === "success"
                      ? "bg-indigo-500/15 border border-indigo-500/50 text-indigo-400 shadow-indigo-500/5"
                      : "bg-gradient-to-r from-indigo-400 to-cyan-400 hover:from-indigo-500 hover:to-cyan-500 text-slate-950 shadow-indigo-500/10 hover:shadow-indigo-500/25"
                  }`}
                >
                  {status === "submitting" ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-slate-950" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Sedang Mengirim...</span>
                    </>
                  ) : status === "success" ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                      <span>Pesan Terkirim dengan Sukses!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Kirim Pesan</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* LOG OF SUBMITTED MESSAGES (INTERACTIVE COMPONENT) */}
        {localMessages.length > 0 && (
          <div className="mt-16 p-6 rounded-2xl bg-gray-900/20 border border-gray-850">
            <div className="flex items-center space-x-2.5 mb-6">
              <MessageSquare className="w-5 h-5 text-indigo-400" />
              <h4 className="text-base font-bold font-display text-white">
                Pesan yang Terkirim (Penyimpanan Lokal Sesi Anda)
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout">
                {localMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-4 rounded-xl bg-gray-950 border border-gray-800 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h5 className="text-xs font-bold text-indigo-400 font-mono">{msg.name}</h5>
                          <p className="text-[10px] text-gray-500 font-mono mt-0.5">{msg.email}</p>
                        </div>
                        <span className="text-[9px] font-mono text-gray-500 flex items-center">
                          <Calendar className="w-2.5 h-2.5 mr-1 text-gray-600" />
                          {msg.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-gray-300 mt-3 italic leading-relaxed">
                        "{msg.message}"
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-900 flex justify-end">
                      <button
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="text-[10px] text-red-500 hover:text-red-400 font-mono font-bold flex items-center space-x-1 hover:underline cursor-pointer"
                        title="Hapus pesan dari cache"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus Pesan</span>
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
