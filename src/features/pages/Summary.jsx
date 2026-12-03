import React from "react";

const processSteps = [
  {
    step: "01",
    title: "Discovery & Structure",
    desc: "Understanding business goals, target users, and planning clean site architecture.",
  },
  {
    step: "02",
    title: "Responsive UI Design",
    desc: "Crafting clean, modern layouts that look sharp across mobile, tablet, and desktop.",
  },
  {
    step: "03",
    title: "Build & Local Testing",
    desc: "Writing modular PHP/Laravel/React code and thoroughly testing on local XAMPP setups.",
  },
  {
    step: "04",
    title: "SEO & Live Launch",
    desc: "Configuring .htaccess URLs, optimizing assets, and deploying smoothly to live servers.",
  },
];

const Summary = () => {
  return (
    <section id="about" className="w-full py-20 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-20">
        {/* About + Process */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              About Me
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Clean Code, Practical Design, Reliable Delivery.
            </h2>
            <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
              I’m Faizan, a Full-Stack Website Developer & Designer based in New
              Delhi with 2+ years of hands-on experience shipping real-world
              production websites. I focus on maintainable modular code, fast
              page loads, and designs that actually help businesses get more
              leads.
            </p>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Alongside my day-to-day PHP, Laravel, and React work, I’m
              continuously strengthening my problem-solving and algorithmic
              logic with Python to write cleaner, more scalable systems.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="p-5 rounded-2xl bg-white border border-slate-200"
              >
                <span className="text-xs font-mono font-bold text-blue-600">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* High-Conversion Contact Banner */}
        <div
          id="contact"
          className="rounded-3xl bg-slate-900 text-white p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8"
        >
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Let’s Work Together
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight">
              Hiring a developer or planning a new website?
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base">
              Drop a message for full-time opportunities, website redesigns, or
              custom web application projects. I usually reply within a few
              hours.
            </p>
          </div>

          <div className="flex flex-wrap gap-3.5 shrink-0">
            <a
              href="mailto:faizansaikh830@gmail.com"
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm sm:text-base transition-colors"
            >
              Email Me
            </a>

            {/* Apna WhatsApp number 91XXXXXXXXXX format mein replace kar lena */}
            <a
              href="https://wa.me/91XXXXXXXXXX?text=Hi%20Faizan%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium text-sm sm:text-base transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Summary;