import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";

const projectsData = [
  {
    id: "01",
    name: "Go2ExportMart",
    category: "PHP & Full-Stack",
    type: "B2B Export Marketplace",
    description:
      "Built responsive company profile layouts, structured product grids, and complete legal & compliance pages for a B2B trade platform.",
    tags: ["PHP", "MySQL", "Bootstrap", "JavaScript", "SEO URLs"],
    img: "/projects/go2exportmart.png",
    link: "https://go2exportmart.com/",
    accent: "from-indigo-600 to-blue-600",
  },
  {
    id: "02",
    name: "BestOK",
    category: "PHP & Full-Stack",
    type: "Dynamic Product Catalog & Blog",
    description:
      "Developed a dynamic PHP & MySQL web application featuring modular product catalogs, blog architecture, and clean .htaccess routing.",
    tags: ["Core PHP", "MySQL", "AJAX", ".htaccess", "Hostinger"],
    img: "/projects/bestok.png",
    link: "https://bestok.in/",
    accent: "from-emerald-600 to-teal-600",
  },
  {
    id: "03",
    name: "The Mona Motors",
    category: "PHP & Full-Stack",
    type: "Automotive Business Website",
    description:
      "Designed and engineered a modern, mobile-first corporate website with modular PHP includes, smooth scroll transitions, and fast load times.",
    tags: ["PHP", "HTML5/CSS3", "Bootstrap", "jQuery"],
    img: "/projects/themonamotors.png",
    link: "https://themonamotors.com/",
    accent: "from-slate-800 to-slate-600",
  },
  {
    id: "04",
    name: "Printmont",
    category: "PHP & Full-Stack",
    type: "API-Driven Print Platform",
    description:
      "Built and deployed an API-integrated PHP web platform with streamlined inquiry workflows and optimized production hosting.",
    tags: ["PHP", "REST API", "MySQL", "JavaScript", "Hostinger"],
    img: "/projects/printmont.png",
    link: "https://printmont.me/",
    accent: "from-violet-600 to-indigo-600",
  },
  {
    id: "05",
    name: "Do It Creation",
    category: "React & Next.js",
    type: "Agency Web Application",
    description:
      "Full-stack web application built with Next.js, TypeScript, GSAP animations, MongoDB backend, and Razorpay payment integration.",
    tags: ["Next.js", "TypeScript", "GSAP", "MongoDB", "Razorpay"],
    img: "/projects/doitcreation.png",
    link: "https://doitcreation.com/",
    accent: "from-amber-500 to-orange-600",
  },
  {
    id: "06",
    name: "Cert Ocean",
    category: "PHP & Full-Stack",
    type: "EdTech Certification Platform",
    description:
      "Custom PHP & MySQL platform with responsive course catalogs, enrollment forms, and PayPal checkout integration.",
    tags: ["Core PHP", "MySQL", "Tailwind CSS", "PayPal"],
    img: "/projects/certocean.png",
    link: "https://certocean.com/",
    accent: "from-cyan-600 to-blue-600",
  },
  {
    id: "07",
    name: "Globsure International",
    category: "React & Next.js",
    type: "Corporate Export Portal",
    description:
      "Interactive React.js frontend styled with Tailwind CSS, paired with MySQL database integration and automated SMTP inquiry routing.",
    tags: ["React.js", "Tailwind CSS", "MySQL", "SMTP Mailer"],
    img: "/projects/globsure.png",
    link: "https://globsureinternational.com/",
    accent: "from-sky-600 to-indigo-700",
  },
  {
    id: "08",
    name: "Bilori Fashion",
    category: "E-Commerce",
    type: "Fashion & Apparel Showcase",
    description:
      "Clean, responsive storefront designed for smooth mobile browsing, clear product categorization, and brand-focused visuals.",
    tags: ["PHP", "Bootstrap", "JavaScript", "Responsive UI"],
    img: "/projects/bilorifashion.png",
    link: "https://bilorifashion.com/",
    accent: "from-rose-500 to-pink-600",
  },
  {
    id: "09",
    name: "Intellectual (IPCGV)",
    category: "PHP & Full-Stack",
    type: "Laravel Web Application",
    description:
      "Structured Laravel & MySQL application with clean MVC architecture and responsive Tailwind CSS interface.",
    tags: ["Laravel", "MySQL", "Tailwind CSS"],
    img: "/projects/ipcgv.png",
    link: "https://ipcgv.com/",
    accent: "from-indigo-600 to-slate-800",
  },
];

const categories = ["All", "PHP & Full-Stack", "React & Next.js", "E-Commerce"];

const ProjectCard = ({ project }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="project-card group bg-[#F8FAFC] rounded-2xl border border-slate-300/80 overflow-hidden hover:border-indigo-400 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-indigo-900/10 transition-all duration-300 flex flex-col">
      {/* Browser Mockup Frame */}
      <div className="bg-[#E6ECF4] border-b border-slate-300/70 px-3.5 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-slate-400/70 group-hover:bg-rose-400 transition-colors"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-slate-400/70 group-hover:bg-amber-400 transition-colors"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-slate-400/70 group-hover:bg-emerald-400 transition-colors"></span>
        </div>
        <span className="text-[11px] text-slate-500 font-mono truncate max-w-[180px]">
          {project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </span>
      </div>

      {/* Preview Thumbnail */}
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="relative aspect-[16/10] w-full overflow-hidden bg-slate-200 block"
      >
        {!imgError ? (
          <img
            src={project.img}
            alt={`${project.name} website preview`}
            onError={() => setImgError(true)}
            loading="lazy"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${project.accent} p-6 flex flex-col justify-between text-white`}
          >
            <span className="text-xs font-mono uppercase tracking-widest opacity-85">
              {project.type}
            </span>
            <div>
              <p className="text-2xl font-bold font-display">{project.name}</p>
              <p className="text-xs opacity-90 mt-1">Click to visit live website ↗</p>
            </div>
          </div>
        )}
      </a>

      {/* Card Content */}
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {project.type}
          </span>
          <span className="text-xs font-mono text-slate-400">#{project.id}</span>
        </div>

        <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
          {project.name}
        </h3>

        <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-[#E8EEF6] text-slate-700"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors"
          >
            Visit Live Site
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M7 17L17 7M7 7h10v10"
              />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const gridRef = useRef(null);

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((item) => item.category === activeCategory);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      id="projects"
      className="w-full py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-[#EDF1F7]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600">
              Selected Live Work
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Websites & Apps Built for Real Businesses
            </h2>
            <p className="mt-2 text-slate-600 max-w-xl text-sm sm:text-base">
              Production websites deployed for B2B exporters, manufacturers,
              e-commerce brands, and growing agencies.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-[#F8FAFC] text-slate-600 border border-slate-300/80 hover:border-indigo-400 hover:text-indigo-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;