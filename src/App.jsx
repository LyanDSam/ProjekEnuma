import { useState } from "react";
import Navbar from "./components/Navbar";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import useTask from "./Hook/useTask";

function App() {
  const [state, setState] = useState("");
  const [tasks, addTask, deleteTask, updateTask] = useTask();
  return (
    <>
      <Navbar />
      <div className="p-2 flex flex-col gap-4 ">
        <div>
          <h1 className="font-bold text-xl">Todo App</h1>
          <p>Ini aplikasi todo simpells</p>
        </div>
        <TodoForm state={state} setState={setState} tasks={tasks} setTasks={addTask} />
        
        <TodoList tasks={tasks} deleteTask={deleteTask} />
      </div>
    </>
  );
}

export default App;
