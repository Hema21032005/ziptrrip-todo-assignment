import { useEffect, useState } from "react";
import API from "../services/api";
import Header from "../components/Header";
import TodoForm from "../components/TodoForm";
import TodoCard from "../components/TodoCard";
import SearchBar from "../components/SearchBar";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [editingTodo, setEditingTodo] = useState(null);

  const fetchTodos = async () => {
    const res = await API.get("/todos");
    setTodos(res.data);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const saveTodo = async (todo) => {
    if (editingTodo) {
      await API.put(`/todos/${editingTodo.id}`, todo);
      setEditingTodo(null);
    } else {
      await API.post("/todos", todo);
    }

    fetchTodos();
  };

  const deleteTodo = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this todo?");
    if (!confirmDelete) return;

    await API.delete(`/todos/${id}`);
    fetchTodos();
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch =
      todo.title.toLowerCase().includes(search.toLowerCase()) ||
      todo.description.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || todo.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container">
      <Header />

      <TodoForm onAdd={saveTodo} editingTodo={editingTodo} />

      <SearchBar
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
      />

      <div className="todo-grid">
        {filteredTodos.length > 0 ? (
          filteredTodos.map((todo) => (
            <TodoCard
              key={todo.id}
              todo={todo}
              onDelete={deleteTodo}
              onEdit={setEditingTodo}
            />
          ))
        ) : (
          <p className="empty">No todos found</p>
        )}
      </div>
    </div>
  );
}

export default TodoList;