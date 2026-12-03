import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Button from "../../components/Button";

const stats = [
  { target: 2, suffix: "+", label: "Years Experience" },
  { target: 15, suffix: "+", label: "Live Projects" },
  { target: 15, suffix: "+", label: "Happy Clients" },
];

const marqueeItems = [
  "PHP & Laravel",
  "React & Next.js",
  "MySQL & MongoDB",
  "Tailwind CSS & Bootstrap",
  "Responsive UI Design",
  "Apache .htaccess SEO",
  "REST APIs & AJAX",
  "Hostinger & cPanel Deployment",
];

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger entrance
      gsap.from(".hero-animate", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });

      // Gentle floating card
      gsap.to(".hero-float-card", {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Animated counters
      gsap.utils.toArray(".stat-number").forEach((el) => {
        const endVal = Number(el.dataset.target);
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: endVal,
          duration: 1.5,
          delay: 0.35,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full pt-24 pb-0 md:pt-32 overflow-hidden border-b border-slate-300/70"
    >
      {/* Eye-Soothing Ambient Gradient Aura */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="animate-float-slow absolute -top-24 -left-24 w-96 h-96 rounded-full bg-indigo-300/25 blur-3xl" />
        <div className="animate-float-delayed absolute top-16 -right-24 w-[28rem] h-[28rem] rounded-full bg-sky-300/25 blur-3xl" />
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: "radial-gradient(#94a3b8 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <div className="hero-animate inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/70 border border-emerald-300/80 text-emerald-800 text-xs sm:text-sm font-medium mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
            </span>
            Available for Full-Time Roles & Freelance Projects
          </div>

          <h1 className="hero-animate text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-slate-900 leading-[1.08]">
            Full-Stack Website{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-blue-600 to-teal-600 bg-clip-text text-transparent">
              Developer
            </span>{" "}
            & UI Designer.
          </h1>

          <p className="hero-animate mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Hi, I’m <span className="font-semibold text-slate-900">Faizan</span>{" "}
            from New Delhi. I craft fast, SEO-ready business websites, dynamic
            product catalogs, and custom web applications using{" "}
            <span className="font-medium text-slate-800">
              PHP, Laravel, React, and MySQL
            </span>
            .
          </p>

          {/* Dual CTAs */}
          <div className="hero-animate mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 text-white text-sm sm:text-base font-medium hover:bg-indigo-600 hover:-translate-y-0.5 transition-all shadow-md shadow-slate-900/10"
            >
              View Live Work
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </a>

            <Button className="bg-[#F8FAFC] border-slate-300 hover:bg-white hover:-translate-y-0.5 transition-all" />
          </div>

          {/* Animated Stats */}
          <div className="hero-animate mt-10 pt-8 border-t border-slate-300/70 w-full grid grid-cols-3 gap-4 sm:gap-8">
            {stats.map((item) => (
              <div key={item.label}>
                <p
                  className="stat-number text-2xl sm:text-3xl font-bold text-slate-900 font-display"
                  data-target={item.target}
                  data-suffix={item.suffix}
                >
                  0{item.suffix}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Floating Glass Snapshot Card */}
        <div className="hero-animate lg:col-span-5">
          <div className="hero-float-card bg-[#F8FAFC]/90 backdrop-blur-md rounded-2xl border border-slate-300/80 shadow-xl shadow-slate-400/15 p-6 sm:p-7">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200/80">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400"></span>
                <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
              </div>
              <span className="text-xs font-mono text-slate-500">
                faizan.config.js
              </span>
            </div>

            <div className="mt-5 space-y-3.5 text-sm">
              <div className="p-3.5 rounded-xl bg-[#EDF1F7] border border-slate-200/80">
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                  Core Focus
                </p>
                <p className="text-slate-800 font-medium mt-1">
                  Responsive UI + Custom Backend + Clean SEO URLs
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-indigo-50/80 border border-indigo-200/70">
                  <p className="text-xs text-indigo-700 font-semibold">
                    Primary Stack
                  </p>
                  <p className="text-slate-800 font-medium mt-1">
                    PHP, Laravel, React, MySQL
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-[#EDF1F7] border border-slate-200/80">
                  <p className="text-xs text-slate-600 font-semibold">
                    Deployment
                  </p>
                  <p className="text-slate-800 font-medium mt-1">
                    Hostinger, cPanel, Apache, Netlify
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-500" />
                  New Delhi, India
                </span>
                <a
                  href="#contact"
                  className="text-indigo-600 font-semibold hover:underline"
                >
                  Let’s discuss your project →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth Infinite Tech Marquee Strip */}
      <div className="w-full bg-[#E3E9F2] border-t border-slate-300/70 py-3.5 overflow-hidden">
        <div className="animate-marquee gap-8 items-center">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-8 text-xs sm:text-sm font-medium text-slate-600 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;