"use client";

import { useState, useRef } from "react";
import { ArrowUpRight, ExternalLink, CheckCircle2, Lock, Eye, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

interface RealProject {
  title: string;
  year: string;
  category: string;
  url: string;
  linkLabel?: string;
  repositoryUrl?: string;
  displayUrl: string;
  badge: string;
  accentGradient: string;
  thumbnail: string;
  frame?: "browser" | "phone";
  tags: string[];
  highlights: string[];
}

const featuredProjectLimit = 4;
const projects: RealProject[] = [
  {
    title: "TradeX Campus",
    year: "2026",
    category: "Student Marketplace",
    url: "https://tradex.pro.et",
    repositoryUrl: "https://github.com/MrDevEm/tradeX_campus-marketplace",
    displayUrl: "tradex.pro.et",
    badge: "Deployed on Render",
    accentGradient: "from-emerald-950/70 via-stone-900 to-black",
    thumbnail: "/projects/tradex-campus.webp",
    tags: [
      "TypeScript", "Vite", "Node.js", "Express", "WebSockets", "Prisma",
      "Neon PostgreSQL", "Zod", "Vitest", "Playwright",
    ],
    highlights: [
      "Our team of three built TradeX Campus so students can sell used textbooks, swap electronics, and give away dorm essentials.",
      "Connected each listing to a buyer–seller chat so students can agree on a public campus meetup spot.",
      "Added email verification and a student ID review workflow for approving sellers before they can post listings.",
    ],
  },
  {
    title: "All Nighter",
    year: "2026",
    category: "Real-time Collaborative Focus App",
    url: "https://all-nighter.pro.et",
    displayUrl: "all-nighter.pro.et",
    badge: "Open Source · Live",
    accentGradient: "from-violet-950/70 via-indigo-950 to-black",
    thumbnail: "/projects/all-nighter.webp",
    tags: [
      "SvelteKit",
      "Svelte 5",
      "TypeScript",
      "Tailwind CSS 4",
      "MQTT",
      "Supabase",
      "GSAP",
      "YouTube IFrame API",
    ],
    highlights: [
      "Built a real-time shared focus room where everyone hears the same synchronized audio stream, with clock-drift compensation, a collaborative queue, live presence, and a countdown to dawn.",
      "Engineered public and private rooms with SHA-256 passkey verification, knock-to-enter approvals, host/admin role management, and automatic dawn archival into a browsable logbook.",
      "Shipped a distraction-free fullscreen desk HUD with focus modes, synthesized audio chimes, midnight wallpapers, and nocturnal profiles with tiered achievement badges.",
    ],
  },
  {
    title: "Addisalem Film Academy",
    year: "2026",
    category: "Fullstack Web & Admin Portal",
    url: "https://addisalemfilms.com",
    displayUrl: "addisalemfilms.com",
    badge: "Live Production in Dessie",
    accentGradient: "from-indigo-950/70 via-stone-900 to-black",
    thumbnail: "/projects/addisalem-screen.webp",
    tags: [
      "React 19",
      "Vite",
      "TypeScript",
      "Tailwind CSS 4",
      "Firebase Auth",
      "Firestore",
      "Cloudinary",
      "EmailJS",
      "Vercel",
    ],
    highlights: [
      "Built and shipped a full production website for a film training academy in Dessie: programs, facilities, awards gallery, student portfolio, and online enrollment.",
      "Engineered a protected admin console using Firebase Auth and Firestore to manage site content dynamically, with images served via Cloudinary.",
      "Implemented prerendered routes and SEO / social-sharing metadata for blazing fast loads and clean link previews.",
    ],
  },
  {
    title: "Axora Movies",
    year: "2025",
    category: "Streaming & Discovery Web App",
    url: "https://axora-movies.vercel.app",
    displayUrl: "axora-movies.vercel.app",
    badge: "Deployed on Vercel",
    accentGradient: "from-blue-950/70 via-slate-900 to-black",
    thumbnail: "/projects/axora-movies.webp",
    tags: [
      "React",
      "Tailwind CSS",
      "React Router",
      "TMDB API",
      "Render Backend",
      "Vercel",
    ],
    highlights: [
      "Built a modern cinematic web application to browse movies and series with detailed info pages, real-time search, and similar-title recommendation algorithms.",
      "Engineered an interactive modal video trailer player and a client-side watchlist management system to save and track favorites.",
      "Deployed with high-availability CDN on Vercel with responsive mobile and desktop viewing experiences.",
    ],
  },
  {
    title: "Gebeya",
    year: "2026",
    category: "Mobile Shopping App",
    url: "https://github.com/emandoyesus/Gebeya2",
    linkLabel: "View on GitHub",
    displayUrl: "github.com/emandoyesus/Gebeya2",
    badge: "Mobile Shopping App",
    accentGradient: "from-emerald-950/70 via-stone-900 to-black",
    thumbnail: "/projects/gebeya.webp",
    frame: "phone",
    tags: ["Flutter", "Dart", "Material 3", "Provider", "SharedPreferences"],
    highlights: [
      "Shoppers can search in Amharic or English for Ethiopian coffee, traditional clothing, electronics, and home goods.",
      "The cart saves items between visits and shows discounts, delivery fees, and taxes in Ethiopian birr before checkout.",
    ],
  },
];

export default function ProjectShowcase() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState(0);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const visibleProjects = showAllProjects ? projects : projects.slice(0, featuredProjectLimit);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const index = Math.round(scrollLeft / (clientWidth * 0.85));
    setActiveProject(Math.min(Math.max(0, index), visibleProjects.length - 1));
  };

  const scrollToProject = (index: number) => {
    if (!scrollRef.current) return;
    const cards = scrollRef.current.children;
    if (cards[index]) {
      (cards[index] as HTMLElement).scrollIntoView({
        behavior: "smooth",
        inline: "start",
        block: "nearest",
      });
      setActiveProject(index);
    }
  };

  return (
    <section id="projects" className="relative z-10 pt-24 sm:pt-32 pb-12 lg:pb-16 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-[1250px] mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center max-w-[720px] mx-auto mb-16"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-accent-soft mb-3 font-mono">
            Featured Projects
          </p>
          <h2 className="font-display text-4xl sm:text-6xl text-chalk font-normal tracking-tight mb-4">
            Production &amp; Shipped Work.
          </h2>
          <p className="font-sans text-base sm:text-lg text-muted">
            Real applications built and shipped — production client work and open-source builds.
          </p>
          <div className="inline-flex lg:hidden items-center gap-1.5 text-xs font-mono text-accent-soft/80 mt-4 select-none">
            <span>Swipe projects to explore</span>
            <span className="animate-pulse">→</span>
          </div>
        </motion.div>

        {/* 1-Row Swipe on Mobile / 2-Column Grid on Desktop */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          id="projects-cards-container"
          className="flex flex-row overflow-x-auto lg:overflow-visible lg:grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch -mx-6 px-6 sm:-mx-10 sm:px-10 lg:mx-0 lg:px-0 pt-2.5 pb-6 lg:pt-1 lg:pb-0 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden after:content-[''] after:shrink-0 after:w-6 sm:after:w-10 lg:after:hidden"
        >
          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.65,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.15,
              }}
              whileHover={{ y: -6, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }}
              className="group/card flex flex-col justify-between bg-card p-5 sm:p-7 border border-hairline relative transition-colors duration-300 hover:border-accent/40 dark:hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.9)] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.12)] w-[86vw] sm:w-[500px] lg:w-auto shrink-0 snap-start"
            >
              <div>
                {/* Browser Window Mockup Frame with Real Thumbnail */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.title} — ${project.linkLabel ?? "Preview Live"}`}
                  className="group/thumb block relative w-full aspect-[16/9.5] overflow-hidden border border-hairline bg-ink mb-6 rounded shadow-2xl"
                >
                  {/* Browser Chrome Title Bar (skipped for mobile phone showcases) */}
                  {(project.frame ?? "browser") === "browser" && (
                    <div className="flex items-center justify-between px-3.5 py-2.5 bg-surface/95 border-b border-hairline backdrop-blur-md z-20 relative select-none">
                      <div className="flex items-center gap-1.5">
                        <span className="size-2.5 rounded-full bg-red-500/80" />
                        <span className="size-2.5 rounded-full bg-amber-500/80" />
                        <span className="size-2.5 rounded-full bg-emerald-500/80" />
                      </div>

                      <div className="flex items-center gap-1.5 px-3 py-1 rounded bg-ink/70 border border-hairline text-[11px] font-mono text-chalk/90 max-w-[220px] sm:max-w-xs truncate">
                        <Lock size={10} className="text-accent-soft shrink-0" />
                        <span className="truncate">{project.displayUrl}</span>
                      </div>

                      <span className="text-[10px] font-mono text-accent-soft uppercase tracking-wider hidden sm:inline-block">
                        {project.year}
                      </span>
                    </div>
                  )}

                  {/* High Quality Rendered Thumbnail Image */}
                  <div
                    className={`relative w-full overflow-hidden bg-black ${
                      (project.frame ?? "browser") === "browser"
                        ? "h-[calc(100%-37px)]"
                        : "h-full"
                    }`}
                  >
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} preview`}
                      className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.03] group-hover/thumb:scale-[1.03] ${
                        (project.frame ?? "browser") === "phone"
                          ? "object-center"
                          : "object-top"
                      }`}
                      loading="lazy"
                    />

                    {/* Floating Visit badge pill */}
                    <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-ink/90 border border-hairline text-chalk text-xs font-mono backdrop-blur-md shadow-lg transition-all duration-300 group-hover/card:border-accent group-hover/card:text-accent-soft">
                      <Eye size={12} className="text-accent-soft" />
                      <span>{project.linkLabel ?? "Preview Live"}</span>
                      <ArrowUpRight size={13} className="text-accent-soft ml-0.5 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 transition-transform" />
                    </div>

                    {/* Left corner tag badge */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-ink/80 border border-hairline/80 text-[10px] font-mono text-chalk/90 backdrop-blur-md">
                      {project.badge}
                    </div>
                  </div>
                </a>

                {/* Project Title and Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-sans text-2xl font-bold text-chalk group-hover/card:text-accent-soft transition-colors inline-flex items-center gap-2"
                    >
                      <span>{project.title}</span>
                      <ExternalLink size={16} className="text-muted" />
                    </a>
                    <p className="font-mono text-xs text-accent-soft mt-0.5">
                      {project.displayUrl} • {project.year}
                    </p>
                    {project.repositoryUrl && (
                      <a
                        href={project.repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-accent-soft hover:underline"
                      >
                        View on GitHub <ArrowUpRight size={13} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Bullet Points from CV */}
                <div className="space-y-2.5 mb-6">
                  {project.highlights.map((bullet, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-chalk/80 leading-relaxed font-sans">
                      <CheckCircle2 size={15} className="text-accent-soft shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Tags Footer */}
              <div className="pt-5 border-t border-hairline">
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted mb-2.5">
                  Technologies Used
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2.5 py-1 border border-hairline bg-surface/80 text-muted font-mono transition-colors hover:text-chalk hover:border-accent/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Swipe Indicators & Dots (hidden on lg screens) */}
        <div className="flex lg:hidden items-center justify-center gap-2 pt-5 select-none" aria-label="Projects pagination">
          {visibleProjects.map((proj, idx) => (
            <button
              key={`proj-dot-${proj.title}`}
              type="button"
              onClick={() => scrollToProject(idx)}
              aria-label={`Go to project ${idx + 1}: ${proj.title}`}
              className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                activeProject === idx
                  ? "w-8 bg-accent"
                  : "w-2.5 bg-hairline-strong hover:bg-muted"
              }`}
            />
          ))}
        </div>
        {projects.length > featuredProjectLimit && (
          <div className="mt-12 lg:mt-16 flex justify-center">
            <button
              type="button"
              aria-controls="projects-cards-container"
              aria-expanded={showAllProjects}
              onClick={() => {
                setShowAllProjects((prev) => {
                  const next = !prev;
                  if (!next) {
                    setActiveProject((curr) => Math.min(curr, featuredProjectLimit - 1));
                  }
                  return next;
                });
              }}
              className="group inline-flex items-center gap-2.5 border border-hairline bg-card px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-chalk transition-all duration-300 hover:border-accent/60 hover:text-accent-soft cursor-pointer"
            >
              <span>{showAllProjects ? "Show fewer projects" : "See all projects"}</span>
              <ChevronDown
                size={14}
                className={`text-accent-soft transition-transform duration-300 ${
                  showAllProjects ? "rotate-180" : "group-hover:translate-y-0.5"
                }`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
