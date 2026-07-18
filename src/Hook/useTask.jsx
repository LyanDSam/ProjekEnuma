import { useEffect, useState } from "react";

const useTask = () => {
  const [tasks, setTasks] = useState( JSON.parse(localStorage.getItem("tasks")) || []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title) => {
    setTasks((prev) => [
      {
        id: +new Date(),
        title: title,
        isDone: false,
      },
      ...prev,
    ]);
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const updateTask = ({id,title,isDone}) => {
    setTasks((prev) =>
    prev.map((task) => task.id === id ? {...task,title,isDone} : task))
  };

  return [tasks, addTask, deleteTask, updateTask];
};

export default useTask;
