import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import API from "../services/api";
import Header from "../components/Header";

function TodoDetails() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");

  const [todo, setTodo] = useState(null);

  useEffect(() => {
    const fetchTodo = async () => {
      const res = await API.get(`/todos/${id}`);
      setTodo(res.data);
    };

    fetchTodo();
  }, [id]);

  if (!todo) {
    return <p>Loading...</p>;
  }

  return (
    <div className="container">
      <Header />

      <div className="details-card">
        <h2>{todo.title}</h2>
        <p>{todo.description}</p>

        <p>Priority: {todo.priority}</p>
        <p>Status: {todo.status}</p>
        <p>Due Date: {todo.dueDate}</p>
        <p>Created At: {new Date(todo.createdAt).toLocaleString()}</p>
        <p>Updated At: {new Date(todo.updatedAt).toLocaleString()}</p>

        <Link to="/">
          <button>Back to Todos</button>
        </Link>
      </div>
    </div>
  );
}

export default TodoDetails;