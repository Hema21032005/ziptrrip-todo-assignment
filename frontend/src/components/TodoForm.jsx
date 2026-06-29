import { useEffect, useState } from "react";

function TodoForm({ onAdd, editingTodo }) {
  const [todo, setTodo] = useState({
    title: "",
    description: "",
    priority: "Medium",
    status: "Pending",
    dueDate: "",
  });

  useEffect(() => {
    if (editingTodo) {
      setTodo(editingTodo);
    }
  }, [editingTodo]);

  const handleChange = (e) => {
    setTodo({
      ...todo,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!todo.title.trim()) {
      alert("Title is required");
      return;
    }

    onAdd(todo);

    setTodo({
      title: "",
      description: "",
      priority: "Medium",
      status: "Pending",
      dueDate: "",
    });
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Title"
        value={todo.title}
        onChange={handleChange}
        required
      />

      <textarea
        name="description"
        placeholder="Description"
        value={todo.description}
        onChange={handleChange}
      />

      <select name="priority" value={todo.priority} onChange={handleChange}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <select name="status" value={todo.status} onChange={handleChange}>
        <option>Pending</option>
        <option>Completed</option>
      </select>

      <input
        type="date"
        name="dueDate"
        value={todo.dueDate}
        onChange={handleChange}
      />

      <button type="submit">
        {editingTodo ? "Update Todo" : "Add Todo"}
      </button>
    </form>
  );
}

export default TodoForm;