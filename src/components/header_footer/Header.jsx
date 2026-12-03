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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
          ? "bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs"
          : "bg-[#FAFAFA]/80 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="flex items-center gap-2 text-lg sm:text-xl font-bold tracking-tight text-slate-900 font-display"
        >
          <span className="w-8 h-8 rounded-lg bg-slate-900 text-white text-sm font-bold flex items-center justify-center">
            F
          </span>
          <span>
            Faizan<span className="text-blue-600">.</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-blue-600 transition-colors"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          className="md:hidden w-10 h-10 rounded-lg border border-slate-200 bg-white flex flex-col items-center justify-center gap-1.5 text-slate-900 cursor-pointer"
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

      {/* Mobile Dropdown Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-white border-b border-slate-200 ${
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
                className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100 hover:text-blue-600 transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="w-full text-center px-4 py-3 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-blue-600 transition-colors"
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