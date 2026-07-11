import { PERSONAL_INFO } from "../constants/portfolioData";
import { ArrowUp, Code2, Heart } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0A0A0B] border-t border-gray-900/80 py-10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left copyright and logo */}
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
              <Code2 className="w-4.5 h-4.5" />
            </div>
            <div className="flex flex-col items-start">
              <span className="text-sm font-display font-bold text-white tracking-tight">
                {PERSONAL_INFO.fullName}
              </span>
              <span className="text-[10px] font-mono text-gray-500 tracking-wider">
                &copy; {new Date().getFullYear()} • Hak Cipta Dilindungi
              </span>
            </div>
          </div>

          {/* Center made with love label */}
          <div className="text-xs text-gray-500 flex items-center space-x-1 font-mono">
            <span>Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-current animate-pulse" />
            <span>menggunakan React & Tailwind CSS</span>
          </div>

          {/* Right Back to Top Button */}
          <button
            onClick={handleScrollToTop}
            className="p-3 rounded-xl bg-gray-950 hover:bg-gray-900 border border-gray-800 text-gray-400 hover:text-white transition-all shadow-md group cursor-pointer"
            title="Kembali ke atas"
          >
            <ArrowUp className="w-4.5 h-4.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>

        </div>
      </div>
    </footer>
  );
}
