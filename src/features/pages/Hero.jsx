import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

const stats = [
  { value: "2+", label: "Years Experience" },
  { value: "15+", label: "Live Projects" },
  { value: "15+", label: "Happy Clients" },
];

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-animate", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full pt-24 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 overflow-hidden"
    >
      {/* Subtle Light Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(#cbd5e1 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Availability Pill */}
          <div className="hero-animate inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs sm:text-sm font-medium mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            Available for Full-Time Roles & Freelance Projects
          </div>

          <h1 className="hero-animate text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-[1.1]">
            Full-Stack Website{" "}
            <span className="text-blue-600">Developer</span> & UI Designer.
          </h1>

          <p className="hero-animate mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Hi, I’m <span className="font-semibold text-slate-900">Faizan</span>{" "}
            from New Delhi. I design and build fast, SEO-ready business websites,
            dynamic product catalogs, and custom web applications using{" "}
            <span className="font-medium text-slate-800">
              PHP, Laravel, React, and MySQL
            </span>
            .
          </p>

          {/* Dual CTAs */}
          <div className="hero-animate mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 text-white text-sm sm:text-base font-medium hover:bg-blue-600 transition-colors shadow-sm"
            >
              View Live Work
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>

            {/* Resume path apne public folder ke exact filename se match kar lena */}
            <a
              href="/Faizan-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-slate-800 border border-slate-300 text-sm sm:text-base font-medium hover:border-slate-900 hover:bg-slate-50 transition-colors"
            >
              Download Resume
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-4-4m4 4l4-4M4 20h16" />
              </svg>
            </a>
          </div>

          {/* Stats Row */}
          <div className="hero-animate mt-10 pt-8 border-t border-slate-200 w-full grid grid-cols-3 gap-4 sm:gap-8">
            {stats.map((item) => (
              <div key={item.label}>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
                  {item.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Clean Visual Snapshot Card */}
        <div className="hero-animate lg:col-span-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/60 p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400"></span>
                <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
              </div>
              <span className="text-xs font-mono text-slate-400">
                faizan.config.js
              </span>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  Core Focus
                </p>
                <p className="text-slate-800 font-medium mt-1">
                  Responsive UI + Custom Backend + Clean SEO URLs
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-100">
                  <p className="text-xs text-blue-600 font-semibold">Primary Stack</p>
                  <p className="text-slate-800 font-medium mt-1">
                    PHP, Laravel, React, MySQL
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-xs text-slate-500 font-semibold">Deployment</p>
                  <p className="text-slate-800 font-medium mt-1">
                    Hostinger, cPanel, Apache, Netlify
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
                <span>Based in Delhi, India</span>
                <a
                  href="#contact"
                  className="text-blue-600 font-semibold hover:underline"
                >
                  Let’s discuss your project →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;