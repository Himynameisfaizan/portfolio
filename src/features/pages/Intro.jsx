import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: "01",
    title: "Business & Corporate Websites",
    description:
      "Clean, responsive websites built to convert visitors into inquiries — optimized for mobile speed and search engines.",
    deliverables: ["Custom UI Design", "Mobile-First Layout", "SEO-Friendly Structure"],
  },
  {
    number: "02",
    title: "Dynamic PHP, Laravel & MySQL Apps",
    description:
      "Scalable backend systems including dynamic product catalogs, blogs, inquiry management, and custom admin dashboards.",
    deliverables: ["Modular PHP / Laravel", "MySQL Architecture", "REST APIs & AJAX"],
  },
  {
    number: "03",
    title: "Modern React & Frontend Interfaces",
    description:
      "Fast, interactive frontend interfaces using React, Tailwind CSS, Bootstrap, and smooth GSAP scroll animations.",
    deliverables: ["React / Next.js UI", "Tailwind & Bootstrap", "Smooth Animations"],
  },
  {
    number: "04",
    title: "Redesign, SEO URLs & Live Deployment",
    description:
      "Upgrading outdated websites into modern responsive designs with clean Apache .htaccess routing and reliable Hostinger/cPanel launch.",
    deliverables: [".htaccess Clean URLs", "Speed Optimization", "Production Deployment"],
  },
];

const Intro = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 30,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="w-full py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#E3E9F2] border-y border-slate-300/70"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            What I Deliver
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            End-to-End Web Solutions, From UI to Live Server
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Whether you are hiring for a product team or need a reliable
            freelance developer for your business website, I handle design,
            development, local testing, and live deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.number}
              className="service-card p-6 sm:p-7 rounded-2xl bg-[#F8FAFC] border border-slate-300/80 hover:border-indigo-400 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-900/5 transition-all duration-300"
            >
              <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-lg bg-indigo-50 text-xs font-mono font-bold text-indigo-600 border border-indigo-200/70">
                {service.number}
              </span>
              <h3 className="mt-3.5 text-xl font-bold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.deliverables.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-[#EDF1F7] border border-slate-300/60 text-xs font-medium text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Intro;