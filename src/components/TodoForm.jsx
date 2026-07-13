const TodoForm = ({ state, setState, setTasks }) => {
  return (
    <div className=" flex gap-2">
      <input
        type="text"
        placeholder="Tambahkan pekerjaan"
        value={state}
        className="p-3 bg-purple-200 rounded-md w-full"
        onChange={(e) => setState(e.target.value)}
      />
      <button
        className="p-3 bg-purple-400 rounded-md"
        onClick={() => {
          if (!state.trim()) return;
          setTasks(state)

          setState("");
        }}
      >
        Tambah
      </button>
    </div>
  );
};

export default TodoForm;
