import { useState } from "react";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editInput, setEditInput] = useState("");

  const addTodo = () => {
    if (input.trim()) {
      setTodos([...todos, input]);
      setInput("");
    }
  };

  const removeTodo = (index) => setTodos(todos.filter((_, i) => i !== index));

  const startEdit = (index) => {
    setEditIndex(index);
    setEditInput(todos[index]);
  };

  const updateTodo = () => {
    if (editInput.trim()) {
      const updated = [...todos];
      updated[editIndex] = editInput;
      setTodos(updated);
      setEditIndex(null);
      setEditInput("");
    }
  };

  const cancelEdit = () => {
    setEditIndex(null);
    setEditInput("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-base-200">
      <div className="card w-full max-w-md bg-base-100 shadow-xl p-6">
        <h2 className="text-2xl font-bold text-center mb-4">Todo App 📝</h2>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Tulis todo..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="input input-bordered w-full"
          />
          <button onClick={addTodo} className="btn btn-primary">
            Tambah
          </button>
        </div>

        {todos.length > 0 ? (
          <ul className="space-y-2">
            {todos.map((todo, i) => (
              <li key={i} className="flex justify-between items-center bg-base-200 p-3 rounded-lg shadow-sm">
                {editIndex === i ? (
                  <div className="flex flex-col w-full gap-2">
                    <input
                      type="text"
                      value={editInput}
                      onChange={(e) => setEditInput(e.target.value)}
                      className="input input-bordered w-full"
                    />
                    <div className="flex gap-2">
                      <button onClick={updateTodo} className="btn btn-success btn-sm flex-1">
                        ✅ Simpan
                      </button>
                      <button onClick={cancelEdit} className="btn btn-error btn-sm flex-1">
                        ❌ Batal
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <span>{todo}</span>
                    <div className="flex gap-2">
                      <button onClick={() => startEdit(i)} className="btn btn-info btn-sm">✏️ Edit</button>
                      <button onClick={() => removeTodo(i)} className="btn btn-error btn-sm">🗑 Hapus</button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-center text-gray-500 italic">Tidak ada todo, yuk tambahkan ✨</p>
        )}
      </div>
    </div>
  );
}

export default TodoApp;
