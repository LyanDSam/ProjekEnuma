import { useRef, useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import useTask from "../Hook/useTask";
import InfoPlaceholder from "../components/InfoPlaceholder";
import FaultyTerminal from "../components/FaultyTerminal";
import DecryptedText from "@/components/DecryptedText";
import ShinyText from "@/components/ShinyText";

const TodoApp = () => {
  const [state, setState] = useState("");
  const [tasks, addTask, deleteTask, updateTask] = useTask();
  const [toast, setToast] = useState(false);
  const [toastText, setToastText] = useState("none");
  const [toastType, setToastType] = useState("none");

  const timeoutRef = useRef(null);
  const handleToast = ({ text, type }) => {
    setToastText(text);
    setToastType(type);
    setToast(true);

    clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setToast(false);
    }, 3000);
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.isDone).length;
  const progressPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="relative min-h-screen text-white pt-24 pb-20 px-4 md:px-8 font-sans overflow-x-hidden">
      {/* Background FaultyTerminal */}
      <div className="fixed inset-0 z-0 bg-black pointer-events-none">
        <FaultyTerminal
          tint="#4f46e5"
          brightness={0.4}
          scanlineIntensity={0.25}
          glitchAmount={0.4}
          flickerAmount={0.3}
          curvature={0.15}
          scale={1.5}
        />
      </div>

      <InfoPlaceholder
        type={toastType}
        text={toastText}
        className={toast ? "block z-50" : "hidden"}
      />

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center w-full">
        {/* Header */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900/80 border border-neutral-800/80 text-xs text-neutral-400 mb-4 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
            Task Organizer
          </div>
          <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-2 uppercase font-mono">
            <DecryptedText
              text="TODO PLANNER"
              animateOn="view"
              revealDirection="center"
              speed={50}
              className="text-white font-mono tracking-widest font-black uppercase"
              encryptedClassName="text-neutral-600 font-mono tracking-widest"
            />
          </h1>
          <p className="text-xs text-neutral-400 max-w-sm">
            <ShinyText
              text="Organize your daily workflows, goals, and targets with style."
              speed={4}
              className="text-neutral-400"
            />
          </p>
        </div>

        {/* Main Glass Panel */}
        <div className="w-full bg-neutral-900/60 border border-neutral-800/80 backdrop-blur-md p-6 rounded-3xl space-y-6 shadow-2xl">
          
          {/* Progress Bar & Stats */}
          {totalTasks > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-neutral-400">Progress</span>
                <span className="text-indigo-400 font-bold">{progressPercent}% ({completedTasks}/{totalTasks})</span>
              </div>
              <div className="w-full h-1.5 bg-neutral-950/80 rounded-full overflow-hidden border border-neutral-900">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 ease-out shadow-[0_0_8px_rgba(99,102,241,0.5)]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          )}

          {/* Form */}
          <TodoForm
            state={state}
            setState={setState}
            tasks={tasks}
            setTasks={addTask}
            toast={handleToast}
          />

          {/* List */}
          <div className="pt-2">
            <TodoList
              tasks={tasks}
              deleteTask={deleteTask}
              updateTask={updateTask}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
