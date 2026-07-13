const TaskPlaceholder = ({title = 'Judul', id,deleteTask}) => {
  return (
    <div className="p-2 bg-purple-500 rounded-xl gap-2 flex flex-row">
        <input type="checkbox" className="select-none ms-2 text-sm font-medium text-heading scale-120"/>
      <div className="flex flex-col w-full gap-3">
        <h1 className="font-semibold text-xl text-white">{title}</h1>
        <div className="flex justify-between">
          <button className="p-1 bg-white rounded-md hover:scale-120 transition-all">Edit</button>
          <button className="p-1 bg-red-500 text-white rounded-md hover:scale-120 transition-all" onClick={ () => {deleteTask(id)}}>
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
};
export default TaskPlaceholder;
