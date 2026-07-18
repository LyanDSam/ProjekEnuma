import { AnimatePresence } from "motion/react";
import TaskPlaceholder from "./TaskPlaceholder";

const TodoList = ({ tasks, deleteTask, updateTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center border border-dashed border-neutral-800 rounded-2xl bg-neutral-900/10">
        <span className="text-2xl mb-1">📋</span>
        <h3 className="text-sm font-semibold text-neutral-400">No tasks yet</h3>
        <p className="text-xs text-neutral-500 mt-1 max-w-[200px]">
          Add something to your list to get started today!
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2.5">
      <AnimatePresence mode="popLayout">
        {tasks.map((task) => (
          <TaskPlaceholder
            key={task.id}
            title={task.title}
            id={task.id}
            isDone={task.isDone}
            deleteTask={deleteTask}
            updateTask={updateTask}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

export default TodoList;
