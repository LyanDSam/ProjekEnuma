import { StarsBackground } from "@/components/animate-ui/components/backgrounds/stars";
import SpotlightCard from "@/components/SpotlightCard";
import DecryptedText from "@/components/DecryptedText";
import ShinyText from "@/components/ShinyText";
import projectsData from "../data/projects.json";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Project = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 16,
      },
    },
  };

  return (
    <div className="relative min-h-screen text-white overflow-hidden bg-black">
      {/* Background Starfield */}
      <div className="absolute inset-0 z-0">
        <StarsBackground speed={60} factor={0.03} starColor="#818cf8" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto pt-28 pb-20 px-6 md:px-12 flex flex-col items-center">
        {/* Header Section */}
        <div className="text-center mb-16 flex flex-col items-center max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800/80 text-[11px] font-semibold tracking-wider text-indigo-400 uppercase mb-4 backdrop-blur-md"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
            My Works
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase">
            <DecryptedText
              text="PROTOFOLIO"
              animateOn="view"
              revealDirection="center"
              speed={55}
              className="text-white font-mono tracking-widest font-black uppercase"
              encryptedClassName="text-neutral-600 font-mono tracking-widest"
            />
          </h1>

          <p className="text-sm md:text-base text-neutral-400">
            <ShinyText
              text="A showcase of digital products, developer tools, and immersive web experiences I have built."
              speed={4}
              className="text-neutral-400 leading-relaxed"
            />
          </p>
        </div>

        {/* Bento Grid layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-12 gap-6 w-full"
        >
          {projectsData.map((project, index) => {
            const isFullWidth = index === 2; // Pokelu is full width
            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                className={`${
                  isFullWidth
                    ? "lg:col-span-12 md:col-span-12"
                    : "lg:col-span-6 md:col-span-6"
                } flex`}
              >
                <SpotlightCard
                  className="group relative flex flex-col justify-between w-full h-full bg-neutral-950/40 border border-neutral-900/60 hover:border-neutral-800/85 rounded-3xl p-6 overflow-hidden transition-all duration-300 backdrop-blur-md shadow-xl"
                  spotlightColor="rgba(99, 102, 241, 0.12)"
                >
                  {isFullWidth ? (
                    /* Horizontal Bento Grid Layout (Full Width Spotlight) */
                    <div className="flex flex-col lg:flex-row gap-6 w-full items-stretch h-full">
                      {/* Image */}
                      <div className="relative w-full lg:w-1/2 aspect-video rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-900 flex-shrink-0">
                        {project.image ? (
                          <>
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/10 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                          </>
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-neutral-950 to-neutral-900 border border-neutral-900 text-neutral-500 font-mono text-[10px] select-none">
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 mb-2 animate-pulse"></span>
                            <span>[ NO PREVIEW AVAILABLE ]</span>
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex flex-col justify-between flex-1 space-y-4 py-1">
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xl md:text-2xl font-black text-neutral-100 group-hover:text-indigo-400 transition-colors duration-300">
                              {project.title}
                            </h3>
                            {project.status === "building" ? (
                              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse flex items-center gap-1">
                                <span className="w-1 h-1 rounded-full bg-amber-400"></span>
                                Building
                              </span>
                            ) : project.featured ? (
                              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                Featured
                              </span>
                            ) : null}
                          </div>
                          <p className="text-xs md:text-sm text-neutral-400 leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        <div className="space-y-4">
                          {/* Tech Tags */}
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag, i) => (
                              <span
                                key={i}
                                className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-neutral-900/80 text-neutral-400 border border-neutral-800/60 hover:border-neutral-700/60 hover:text-neutral-200 transition-all duration-200"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          {/* Action Buttons */}
                          {project.status === "building" || project.demoUrl || project.githubUrl ? (
                            <div className="flex items-center gap-3 pt-1 border-t border-neutral-900/60">
                              {project.status === "building" ? (
                                <div className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-neutral-900/60 text-neutral-500 text-xs font-semibold rounded-xl border border-neutral-800/40 select-none cursor-not-allowed">
                                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                                  <span>In Progress</span>
                                </div>
                              ) : project.demoUrl ? (
                                <a
                                  href={project.demoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-xs font-semibold rounded-xl transition-all duration-200 shadow-md cursor-pointer"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                  <span>Live Demo</span>
                                </a>
                              ) : null}
                              {project.githubUrl ? (
                                <a
                                  href={project.githubUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-neutral-900 hover:bg-neutral-800 hover:text-white active:scale-95 text-neutral-300 text-xs font-semibold rounded-xl border border-neutral-800/80 transition-all duration-200 cursor-pointer"
                                >
                                  <Github className="w-3.5 h-3.5" />
                                  <span>GitHub</span>
                                </a>
                              ) : null}
                            </div>
                          ) : (
                            <div className="flex items-center justify-center py-2 bg-neutral-950/20 border border-dashed border-neutral-900/50 rounded-xl text-[10px] font-mono text-neutral-500 tracking-wider select-none w-full">
                              <span>[ SOURCE CLOSED // INTERNAL ONLY ]</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Standard Bento Grid Layout (Vertical Stack) */
                    <>
                      <div className="space-y-4">
                        {/* Image Container */}
                        {project.image ? (
                          <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-900">
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/10 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                          </div>
                        ) : (
                          <div className="relative w-full aspect-video rounded-2xl flex flex-col items-center justify-center bg-gradient-to-br from-neutral-950 to-neutral-900 border border-neutral-900 text-neutral-500 font-mono text-[10px] overflow-hidden select-none">
                            <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:16px_16px]" />
                            <span className="w-1.5 h-1.5 rounded-full bg-neutral-600 mb-2 animate-pulse"></span>
                            <span>[ NO PREVIEW AVAILABLE ]</span>
                          </div>
                        )}

                        {/* Title & Description */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xl font-bold text-neutral-100 group-hover:text-indigo-400 transition-colors duration-300">
                              {project.title}
                            </h3>
                            {project.status === "building" ? (
                              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 animate-pulse flex items-center gap-1">
                                <span className="w-1 h-1 rounded-full bg-amber-400"></span>
                                Building
                              </span>
                            ) : project.featured ? (
                              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                Featured
                              </span>
                            ) : null}
                          </div>
                          <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4 pt-4 mt-auto">
                        {/* Tech Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-neutral-900/80 text-neutral-400 border border-neutral-800/60 hover:border-neutral-700/60 hover:text-neutral-200 transition-all duration-200"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Buttons */}
                        {project.status === "building" || project.demoUrl || project.githubUrl ? (
                          <div className="flex items-center gap-3 pt-1 border-t border-neutral-900/60">
                            {project.status === "building" ? (
                              <div className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-neutral-900/60 text-neutral-500 text-xs font-semibold rounded-xl border border-neutral-800/40 select-none cursor-not-allowed">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                                <span>In Progress</span>
                              </div>
                            ) : project.demoUrl ? (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white text-xs font-semibold rounded-xl transition-all duration-200 shadow-md cursor-pointer"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                                <span>Live Demo</span>
                              </a>
                            ) : null}
                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-neutral-900 hover:bg-neutral-800 hover:text-white active:scale-95 text-neutral-300 text-xs font-semibold rounded-xl border border-neutral-800/80 transition-all duration-200 cursor-pointer"
                              >
                                <Github className="w-3.5 h-3.5" />
                                <span>GitHub</span>
                              </a>
                            ) : null}
                          </div>
                        ) : (
                          <div className="flex items-center justify-center py-2 bg-neutral-950/20 border border-dashed border-neutral-900/50 rounded-xl text-[10px] font-mono text-neutral-500 tracking-wider select-none">
                            <span>[ SOURCE CLOSED // INTERNAL ONLY ]</span>
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default Project;