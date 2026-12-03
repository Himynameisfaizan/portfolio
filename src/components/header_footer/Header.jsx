import React, { useState, useEffect } from "react";

const navLinks = [
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "About", href: "#about" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 12);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isOpen
          ? "bg-[#F4F7FB]/90 backdrop-blur-md border-b border-slate-300/70 shadow-sm"
          : "bg-[#EDF1F7]/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      {/* Scroll Progress Indicator */}
      <div
        className="h-[2.5px] bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-500 transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
        {/* Pixel-Centered SVG Brand Mark */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="group flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-tight text-slate-900 font-display"
        >
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-900 to-indigo-900 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform shrink-0">
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 text-white"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6.75 4.5H17.25V7.5H10V10.75H15.75V13.75H10V19.5H6.75V4.5Z"
                fill="currentColor"
              />
            </svg>
          </span>
          <span>
            Faizan<span className="text-indigo-600">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="relative text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-indigo-600 after:transition-all hover:after:w-full"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-indigo-600 hover:-translate-y-0.5 transition-all shadow-sm"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          className="md:hidden w-10 h-10 rounded-xl border border-slate-300 bg-[#F8FAFC] flex flex-col items-center justify-center gap-1.5 text-slate-900 cursor-pointer"
        >
          <span
            className={`w-5 h-0.5 bg-slate-900 rounded-full transition-transform duration-300 ${
              isOpen ? "translate-y-1 rotate-45" : ""
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-slate-900 rounded-full transition-transform duration-300 ${
              isOpen ? "-translate-y-1 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-[#F4F7FB] border-b border-slate-300/80 ${
          isOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0 border-b-0"
        }`}
      >
        <div className="px-4 pt-3 pb-6 space-y-4">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="px-3 py-2.5 rounded-xl text-base font-medium text-slate-700 hover:bg-slate-200/70 hover:text-indigo-600 transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-4 py-3 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-indigo-600 transition-colors"
            >
              Let’s Discuss a Project
            </a>
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <a href="tel:+917835901533" className="hover:text-slate-900">
                +91 78359 01533
              </a>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/Himynameisfaizan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-900 font-medium"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/faizan-sheikh-18791b285/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-900 font-medium"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;