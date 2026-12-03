import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    company: "Digital Web Trackers",
    role: "Website Developer & Designer",
    duration: "March 2026 – Present",
    location: "New Delhi, India",
    current: true,
    highlights: [
      "Designed and developed responsive PHP, Laravel, and MySQL business websites for B2B exporters, manufacturers, and e-commerce clients (including Go2ExportMart, BestOK, The Mona Motors, and Printmont).",
      "Implemented modular PHP architectures with shared header/footer includes, dynamic product catalogs, blogs, and SEO-friendly Apache .htaccess routing.",
      "Handled complete testing on local XAMPP environments before deploying clean, fast-loading builds to live Hostinger servers.",
    ],
    tech: ["PHP", "Laravel", "MySQL", "Bootstrap", "JavaScript", "jQuery", "AJAX", "Hostinger"],
  },
  {
    company: "Do It Creation",
    role: "Full Stack Developer",
    duration: "Jan 2025 – Feb 2026",
    location: "New Delhi, India",
    current: false,
    highlights: [
      "Transitioned agency delivery from basic WordPress templates to custom-coded web applications using React, Next.js, PHP, and Laravel.",
      "Built scalable frontend interfaces and backend database workflows, integrating payment gateways like Razorpay and PayPal for live client platforms.",
      "Collaborated directly on client requirements to deliver production-ready projects on tight timelines, helping expand agency capabilities.",
    ],
    tech: ["React.js", "Next.js", "Core PHP", "Laravel", "MySQL", "MongoDB", "Tailwind CSS"],
  },
];

const Experience = () => {
  const expRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exp-card", {
        x: -24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.18,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: expRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, expRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={expRef}
      id="experience"
      className="w-full py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#EDF1F7]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Career Journey
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Professional Experience
          </h2>
        </div>

        <div className="relative border-l-2 border-slate-300 ml-3 sm:ml-4 space-y-10">
          {experienceData.map((exp) => (
            <div key={exp.company} className="exp-card relative pl-7 sm:pl-10">
              <span
                className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-[#EDF1F7] ${
                  exp.current ? "bg-indigo-600 ring-4 ring-indigo-200" : "bg-slate-400"
                }`}
              />

              <div className="bg-[#F8FAFC] rounded-2xl border border-slate-300/80 p-6 sm:p-7 shadow-sm hover:border-indigo-300 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200/80">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                        {exp.role}
                      </h3>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm sm:text-base font-medium text-indigo-600 mt-0.5">
                      {exp.company} ·{" "}
                      <span className="text-slate-500 font-normal">
                        {exp.location}
                      </span>
                    </p>
                  </div>

                  <span className="text-xs sm:text-sm font-medium text-slate-600 bg-[#E6ECF4] px-3 py-1.5 rounded-lg self-start sm:self-center">
                    {exp.duration}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.highlights.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tech.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs font-medium rounded-md bg-[#EDF1F7] border border-slate-300/70 text-slate-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;