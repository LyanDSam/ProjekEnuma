import TaskPlaceholder from "./TaskPlaceholder";

const TodoList = ({tasks,deleteTask}) => {
  return (
    <div className="flex flex-col gap-1">
      {tasks.map((task, index) => (
        <TaskPlaceholder key={index} title={task.title} id={task.id} deleteTask={deleteTask}/>
      ))}
    </div>
  );
};
export default TodoList;
