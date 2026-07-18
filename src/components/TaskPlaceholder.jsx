import { useState, useRef, useEffect } from "react";
import { Check, Trash2, Edit3, X } from "lucide-react";
import { motion } from "motion/react";

const TaskPlaceholder = ({ title, id, isDone, deleteTask, updateTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleChecked = (e) => {
    updateTask({ id, title, isDone: e.target.checked });
  };

  const handleSave = () => {
    const trimmed = editTitle.trim();
    if (trimmed.length >= 2 && trimmed.length <= 20) {
      updateTask({ id, title: trimmed, isDone });
      setIsEditing(false);
    } else {
      setEditTitle(title);
      setIsEditing(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditTitle(title);
      setIsEditing(false);
    }
  };

  // Playful Emoji matcher
  const getPlayfulEmoji = (text) => {
    const lower = text.toLowerCase();
    if (lower.includes("belajar") || lower.includes("study") || lower.includes("buku") || lower.includes("read") || lower.includes("sekolah")) return "📚";
    if (lower.includes("makan") || lower.includes("food") || lower.includes("cook") || lower.includes("minum") || lower.includes("kopi") || lower.includes("mcd")) return "🍕";
    if (lower.includes("main") || lower.includes("game") || lower.includes("play") || lower.includes("mlbb")) return "🎮";
    if (lower.includes("olahraga") || lower.includes("run") || lower.includes("gym") || lower.includes("sport") || lower.includes("jalan") || lower.includes("sepeda")) return "⚡";
    if (lower.includes("tidur") || lower.includes("sleep") || lower.includes("rest") || lower.includes("night") || lower.includes("rebahan")) return "😴";
    if (lower.includes("code") || lower.includes("coding") || lower.includes("program") || lower.includes("dev") || lower.includes("web")) return "💻";
    if (lower.includes("design") || lower.includes("art") || lower.includes("draw") || lower.includes("gambar") || lower.includes("figma")) return "🎨";
    if (lower.includes("music") || lower.includes("song") || lower.includes("guitar") || lower.includes("nyanyi") || lower.includes("spotify")) return "🎵";
    
    const defaults = ["✨", "🧸", "🎈", "🐱", "🚀", "🍭", "🍀", "🍩", "🐳", "🐹", "🦖", "🌻"];
    return defaults[Math.abs(id) % defaults.length];
  };

  const emoji = getPlayfulEmoji(title);

  // Playful pastel color themes
  const themes = [
    { bg: "bg-rose-500/10 border-rose-500/20 hover:border-rose-500/40 text-rose-200", check: "bg-rose-500 border-rose-500", accent: "text-rose-400", focus: "border-rose-500/50 focus:border-rose-500" },
    { bg: "bg-indigo-500/10 border-indigo-500/20 hover:border-indigo-500/40 text-indigo-200", check: "bg-indigo-500 border-indigo-500", accent: "text-indigo-400", focus: "border-indigo-500/50 focus:border-indigo-500" },
    { bg: "bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/40 text-emerald-200", check: "bg-emerald-500 border-emerald-500", accent: "text-emerald-400", focus: "border-emerald-500/50 focus:border-emerald-500" },
    { bg: "bg-amber-500/10 border-amber-500/20 hover:border-amber-500/40 text-amber-200", check: "bg-amber-500 border-amber-500", accent: "text-amber-400", focus: "border-amber-500/50 focus:border-amber-500" },
    { bg: "bg-sky-500/10 border-sky-500/20 hover:border-sky-500/40 text-sky-200", check: "bg-sky-500 border-sky-500", accent: "text-sky-400", focus: "border-sky-500/50 focus:border-sky-500" },
  ];
  const theme = themes[Math.abs(id) % themes.length];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: -20 }}
      transition={{ type: "spring", stiffness: 350, damping: 15 }}
      whileHover={{ scale: 1.015 }}
      className={`group flex items-center justify-between p-4 rounded-3xl border transition-all duration-300 ${
        isDone
          ? "bg-neutral-950/20 border-neutral-900/40 opacity-50 grayscale-[20%]"
          : theme.bg
      } shadow-md`}
    >
      <div className="flex items-center gap-3.5 flex-1 min-w-0">
        {/* Playful Checkbox */}
        <label className="relative flex items-center justify-center w-6 h-6 rounded-full border border-neutral-700 hover:border-indigo-400 cursor-pointer transition-all duration-250 select-none">
          <input
            type="checkbox"
            className="sr-only"
            checked={isDone}
            onChange={handleChecked}
          />
          <motion.span
            animate={{ scale: isDone ? 1 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
            className={`w-3.5 h-3.5 rounded-full ${theme.check} shadow-[0_0_8px_rgba(99,102,241,0.5)]`}
          />
        </label>

        {/* Playful Emoji Prefix & Title */}
        <span className="text-lg flex-shrink-0 select-none">{emoji}</span>
        
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className={`flex-1 bg-neutral-950/80 border rounded-2xl px-3 py-1.5 text-sm text-white focus:outline-none font-medium ${theme.focus}`}
          />
        ) : (
          <span
            className={`text-sm font-semibold truncate transition-all duration-300 ${
              isDone ? "line-through text-neutral-500" : "text-neutral-200"
            }`}
          >
            {title}
          </span>
        )}
      </div>

      <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ml-3">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="p-1.5 hover:bg-neutral-800 rounded-xl text-emerald-400 hover:text-emerald-300 transition-all cursor-pointer"
              title="Save"
            >
              <Check className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setEditTitle(title);
                setIsEditing(false);
              }}
              className="p-1.5 hover:bg-neutral-800 rounded-xl text-neutral-400 hover:text-neutral-300 transition-all cursor-pointer"
              title="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 hover:bg-neutral-800/80 rounded-xl text-neutral-400 hover:text-white transition-all cursor-pointer"
              title="Edit Task"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => deleteTask(id)}
              className="p-1.5 hover:bg-red-950/30 rounded-xl text-neutral-500 hover:text-red-400 transition-all cursor-pointer"
              title="Delete Task"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default TaskPlaceholder;
