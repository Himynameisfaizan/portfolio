import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skillsData = [
  {
    category: "Frontend & UI",
    subtitle: "Responsive interfaces & smooth interactions",
    items: [
      { name: "HTML5 & CSS3", icon: "" },
      { name: "JavaScript", icon: "/icons/tools/js.png" },
      { name: "React.js", icon: "/icons/tools/react.png" },
      { name: "Next.js", icon: "/icons/tools/next.png" },
      { name: "Tailwind CSS", icon: "/icons/tools/tailwind.png" },
      { name: "Bootstrap", icon: "/icons/tools/bootstrap.svg" },
      { name: "jQuery & AJAX", icon: "" },
      { name: "GSAP", icon: "/icons/tools/gsap.png" },
      { name: "TypeScript", icon: "/icons/tools/TypeScript.png" },
    ],
  },
  {
    category: "Backend & APIs",
    subtitle: "Server-side logic, routing & integrations",
    items: [
      { name: "PHP", icon: "/icons/tools/PHP.png" },
      { name: "Laravel", icon: "/icons/tools/Laravel.png" },
      { name: "Node.js", icon: "/icons/tools/node.png" },
      { name: "Express.js", icon: "/icons/tools/express.png" },
      { name: "Python (Core)", icon: "" },
      { name: "REST APIs", icon: "" },
    ],
  },
  {
    category: "Database & Caching",
    subtitle: "Structured schemas & optimized queries",
    items: [
      { name: "MySQL", icon: "/icons/tools/mysql.svg" },
      { name: "MongoDB", icon: "/icons/tools/mongodb.svg" },
      { name: "Redis", icon: "/icons/tools/Redis.png" },
    ],
  },
  {
    category: "Deployment & Workflow",
    subtitle: "Testing, version control & production hosting",
    items: [
      { name: "Git", icon: "/icons/tools/git.png" },
      { name: "GitHub", icon: "/icons/tools/github.png" },
      { name: "Hostinger / cPanel", icon: "" },
      { name: "Apache (.htaccess)", icon: "" },
      { name: "Postman", icon: "/icons/tools/Postman.png" },
      { name: "WordPress", icon: "/icons/tools/wordpress.png" },
    ],
  },
];

const SkillPill = ({ item }) => {
  const [imgError, setImgError] = useState(false);
  const showImage = item.icon && !imgError;

  return (
    <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#EDF1F7] border border-slate-300/70 hover:border-indigo-400 hover:bg-white hover:-translate-y-0.5 hover:shadow-sm transition-all">
      {showImage ? (
        <img
          src={item.icon}
          alt={item.name}
          onError={() => setImgError(true)}
          className="w-5 h-5 object-contain shrink-0"
        />
      ) : (
        <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-700 text-[10px] font-bold flex items-center justify-center shrink-0">
          {item.name.slice(0, 2).toUpperCase()}
        </span>
      )}
      <span className="text-sm font-medium text-slate-800">{item.name}</span>
    </div>
  );
};

const Tools = () => {
  const toolsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".skill-group", {
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: toolsRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, toolsRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={toolsRef}
      id="skills"
      className="w-full py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#E3E9F2] border-y border-slate-300/70"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
            Tech Stack
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
            Tools & Technologies I Work With
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsData.map((section) => (
            <div
              key={section.category}
              className="skill-group p-6 sm:p-7 rounded-2xl bg-[#F8FAFC] border border-slate-300/80"
            >
              <h3 className="text-lg font-bold text-slate-900">
                {section.category}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5 mb-5">
                {section.subtitle}
              </p>

              <div className="flex flex-wrap gap-2.5">
                {section.items.map((item) => (
                  <SkillPill key={item.name} item={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;