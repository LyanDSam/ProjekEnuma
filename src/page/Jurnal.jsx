import { useState } from "react";
import { StarsBackground } from "@/components/animate-ui/components/backgrounds/stars";
import DecryptedText from "@/components/DecryptedText";
import ShinyText from "@/components/ShinyText";
import initialJurnalData from "../data/jurnal.json";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, Tag, BookOpen, X } from "lucide-react";

const Jurnal = () => {
  const [jurnalList] = useState(initialJurnalData);
  const [activeId, setActiveId] = useState(initialJurnalData[0]?.id || "");
  const [activeCategory, setActiveCategory] = useState("All");
  const [showFullscreen, setShowFullscreen] = useState(false);

  const activeEntry = jurnalList.find((entry) => entry.id === activeId);

  // Filter Categories
  const categories = ["All", ...new Set(jurnalList.map((j) => j.category))];
  const filteredJurnal = activeCategory === "All"
    ? jurnalList
    : jurnalList.filter((j) => j.category === activeCategory);

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden bg-black">
      {/* Background Starfield */}
      <div className="absolute inset-0 z-0">
        <StarsBackground speed={40} factor={0.02} starColor="#6366f1" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto pt-28 pb-20 px-4 md:px-8 flex flex-col items-center">
        {/* Header Section */}
        <div className="text-center mb-12 flex flex-col items-center max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/90 border border-neutral-800/80 text-[11px] font-semibold tracking-wider text-indigo-400 uppercase mb-4 backdrop-blur-md"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
            Personal Diary
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase">
            <DecryptedText
              text="MY JOURNAL"
              revealDirection="center"
              speed={50}
              className="text-white font-mono tracking-widest font-black uppercase"
              encryptedClassName="text-neutral-600 font-mono tracking-widest"
            />
          </h1>

          <p className="text-sm text-neutral-400">
            <ShinyText
              text="Tempat saya merekam perjalanan, tantangan, dan pembelajaran yang saya lewati."
              speed={4}
              className="text-neutral-400"
            />
          </p>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                const catEntries = cat === "All"
                  ? jurnalList
                  : jurnalList.filter((j) => j.category === cat);
                if (catEntries.length > 0) {
                  setActiveId(catEntries[0].id);
                } else {
                  setActiveId("");
                }
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                  : "bg-neutral-900/80 text-neutral-400 border border-neutral-800/60 hover:text-white hover:border-neutral-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Book Container */}
        <div className="relative w-full aspect-auto lg:aspect-[16/10] bg-neutral-950/20 border border-neutral-900/80 rounded-[2.5rem] p-3 md:p-6 shadow-[0_30px_70px_rgba(0,0,0,0.9)] backdrop-blur-md">
          {/* Inner Book Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0.5 rounded-[2rem] overflow-hidden min-h-[500px] lg:h-full bg-neutral-900/40 relative">
            
            {/* Center Book Bind/Fold Effect (3D Spine) */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-[30px] -ml-[15px] bg-gradient-to-r from-black/50 via-neutral-950/70 to-black/50 z-30 border-l border-r border-neutral-800/20 shadow-inner">
              <div className="absolute inset-0 flex flex-col justify-around items-center py-6 opacity-30 pointer-events-none">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="w-1.5 h-6 rounded-full bg-neutral-700 shadow-md border-t border-neutral-500" />
                ))}
              </div>
            </div>

            {/* LEFT PAGE: Index / List */}
            <div className="p-6 md:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-neutral-800/40 bg-neutral-950/50 backdrop-blur-xl relative z-10">
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-neutral-900/60 pb-3">
                  <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold tracking-widest uppercase">
                    <BookOpen className="w-4 h-4" />
                    <span>Daftar Isi</span>
                  </div>
                </div>

                {/* Journal List */}
                <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-2 custom-scrollbar">
                  <AnimatePresence>
                    {filteredJurnal.length > 0 ? (
                      filteredJurnal.map((entry) => (
                        <motion.div
                          key={entry.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          onClick={() => {
                            setActiveId(entry.id);
                          }}
                          className={`group p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex justify-between items-start gap-4 ${
                            activeId === entry.id
                              ? "bg-indigo-500/10 border-indigo-500/40 shadow-inner"
                              : "bg-neutral-900/40 border-neutral-900/60 hover:bg-neutral-900/70 hover:border-neutral-800"
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-400">
                              <span className="flex items-center gap-1">
                                <Calendar className="w-3 h-3 text-indigo-400" />
                                {entry.date}
                              </span>
                              <span className="px-1.5 py-0.5 rounded bg-neutral-800 text-[9px] font-bold text-neutral-300 border border-neutral-700/50">
                                {entry.category}
                              </span>
                            </div>
                            <h3 className="text-sm font-bold text-neutral-100 group-hover:text-indigo-400 transition-colors duration-200">
                              {entry.title}
                            </h3>
                          </div>
                        </motion.div>
                      ))
                    ) : (
                      <div className="text-center py-10 text-neutral-500 text-xs font-mono">
                        Belum ada jurnal dalam kategori ini.
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Book Info Footer */}
              <div className="pt-6 border-t border-neutral-900/60 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                <span>Samuel's Digital Logbook v1.0</span>
                <span>Page {filteredJurnal.length} entries</span>
              </div>
            </div>

            {/* RIGHT PAGE: Detail */}
            <div className="p-6 md:p-8 flex flex-col justify-between bg-neutral-950/20 relative z-10 min-h-[400px]">
              
              {/* Subtle notebook lines pattern inside the page background */}
              <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:100%_24px] z-0 m-6" />

              <div className="relative z-10 h-full flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {activeEntry ? (
                    /* Jurnal Detail Content */
                    <motion.div
                      key={activeEntry.id}
                      initial={{ opacity: 0, x: 15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -15 }}
                      className="space-y-6 h-full flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        {/* Title & Metadata */}
                        <div className="space-y-1.5 border-b border-neutral-900/60 pb-3">
                          <div className="flex items-center gap-2 text-[10px] font-mono text-neutral-400">
                            <span className="flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                              {activeEntry.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Tag className="w-3 h-3 text-indigo-400" />
                              {activeEntry.category}
                            </span>
                          </div>
                          <h2 className="text-xl md:text-2xl font-extrabold text-neutral-100 leading-tight">
                            {activeEntry.title}
                          </h2>
                        </div>

                        {/* Flex layout for image and text */}
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-start">
                          {/* Polaroid image element */}
                          <div className="md:col-span-2 flex justify-center py-2">
                            <div 
                              onClick={() => setShowFullscreen(true)}
                              className="bg-neutral-100 p-2.5 pb-7 rounded-lg shadow-xl border border-neutral-200/50 -rotate-2 hover:rotate-0 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 w-full max-w-[240px] pointer-events-auto cursor-zoom-in"
                            >
                              <div className="w-full rounded overflow-hidden bg-neutral-200">
                                <img
                                  src={activeEntry.image}
                                  alt={activeEntry.title}
                                  className="w-full h-auto object-cover"
                                />
                              </div>
                              <div className="text-center mt-2.5 font-mono text-[9px] text-neutral-600 font-bold overflow-hidden text-ellipsis whitespace-nowrap">
                                {activeEntry.category} // {activeEntry.date.split(",")[0]}
                              </div>
                            </div>
                          </div>

                          {/* Story content text */}
                          <div className="md:col-span-3">
                            <p className="text-xs md:text-sm text-neutral-300 leading-relaxed font-sans text-justify select-text">
                              {activeEntry.content}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Right page footer */}
                      <div className="pt-4 border-t border-neutral-900/60 flex justify-between items-center text-[10px] font-mono text-neutral-500">
                        <span>Signature: Samuel L. S.</span>
                        <span>ID: {activeEntry.id}</span>
                      </div>
                    </motion.div>
                  ) : (
                    /* Empty state */
                    <div className="flex flex-col items-center justify-center py-20 text-neutral-500 space-y-3">
                      <BookOpen className="w-10 h-10 text-neutral-600" />
                      <p className="text-xs font-mono text-center">Pilih catatan di sebelah kiri untuk mulai membaca.</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Lightbox / Fullscreen Image Overlay */}
      <AnimatePresence>
        {showFullscreen && activeEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowFullscreen(false)}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 backdrop-blur-md cursor-zoom-out p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-5xl max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setShowFullscreen(false)}
                className="absolute -top-12 right-0 text-white hover:text-indigo-400 p-2 transition-colors cursor-pointer"
              >
                <X className="w-7 h-7" />
              </button>

              <img
                src={activeEntry.image}
                alt={activeEntry.title}
                className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl border border-neutral-800"
              />

              <div className="mt-4 text-center">
                <h3 className="text-lg font-bold text-white font-mono">{activeEntry.title}</h3>
                <p className="text-xs text-neutral-400 font-mono mt-1">
                  {activeEntry.category} // {activeEntry.date}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Jurnal;
