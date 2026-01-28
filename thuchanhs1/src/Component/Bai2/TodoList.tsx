import React, { useEffect, useState } from "react";

interface Todo {
  id: number;
  text: string;
}

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    const data = localStorage.getItem("todos");
    if (data) setTodos(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleAddOrUpdate = () => {
    if (!input.trim()) return;

    if (editingId === null) {
      setTodos([...todos, { id: Date.now(), text: input }]);
    } else {
      setTodos(
        todos.map((t) => (t.id === editingId ? { ...t, text: input } : t)),
      );
      setEditingId(null);
    }

    setInput("");
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const handleEdit = (todo: Todo) => {
    setInput(todo.text);
    setEditingId(todo.id);
  };

  const handleClearAll = () => {
    setTodos([]);
    localStorage.removeItem("todos");
  };

  return (
    <>
      <h2>Todo List</h2>

      <input value={input} onChange={(e) => setInput(e.target.value)} />

      <button onClick={handleAddOrUpdate}>
        {editingId === null ? "Thêm" : "Cập nhật"}
      </button>

      <button onClick={handleClearAll}>Clear</button>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => handleEdit(todo)}>Sửa</button>
            <button onClick={() => handleDelete(todo.id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default TodoList;
