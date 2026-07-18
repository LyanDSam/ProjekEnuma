import { Plus } from "lucide-react";

const TodoForm = ({ state, setState, setTasks, toast }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = state.trim();
    if (trimmed.length < 2) {
      toast({ text: "Min 2 karakter", type: "warning" });
      return;
    }
    if (trimmed.length > 20) {
      toast({ text: "Maks 20 karakter", type: "warning" });
      return;
    }
    setTasks(trimmed);
    setState("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2.5 w-full">
      <input
        type="text"
        placeholder="Add a new task..."
        value={state}
        className="flex-1 px-4 py-3 bg-neutral-950/60 border border-neutral-800/80 hover:border-neutral-700/60 focus:border-indigo-500/80 rounded-2xl text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/30 transition-all duration-300 shadow-inner"
        onChange={(e) => setState(e.target.value)}
      />
      <button
        type="submit"
        className="px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-2xl text-sm transition-all duration-300 flex items-center justify-center gap-1.5 shadow-lg shadow-indigo-650/20 active:scale-95 cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Add</span>
      </button>
    </form>
  );
};

export default TodoForm;
