import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Brand & Email */}
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="text-lg font-bold text-slate-900 font-display"
            >
              Faizan<span className="text-blue-600">.</span>
            </a>
            <p className="text-sm text-slate-500 mt-1">
              Full-Stack Website Developer & UI Designer · New Delhi, India
            </p>
            <a
              href="mailto:faizansaikh830@gmail.com"
              className="inline-block mt-2 text-sm sm:text-base font-semibold text-slate-900 hover:text-blue-600 transition-colors break-all"
            >
              faizansaikh830@gmail.com
            </a>
          </div>

          {/* Right: Social & Direct Links */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="https://wa.me/917835901533"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:border-emerald-500 hover:text-emerald-600 hover:bg-emerald-50/50 transition-colors"
            >
              WhatsApp
            </a>

            <a
              href="tel:+917835901533"
              aria-label="Call Faizan"
              className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
            >
              +91 78359 01533
            </a>

            <a
              href="https://github.com/Himynameisfaizan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:border-slate-900 hover:text-slate-900 hover:bg-slate-50 transition-colors"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/faizan-sheikh-18791b285/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="px-3.5 py-2 rounded-lg border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50/50 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p>© {year} Faizan. All rights reserved.</p>
          <p>Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;