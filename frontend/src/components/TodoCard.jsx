import { Link } from "react-router-dom";

function TodoCard({ todo, onDelete, onEdit }) {
  return (
    <div className="todo-card">
      <h3>{todo.title}</h3>
      <p>{todo.description}</p>

      <p><strong>Priority:</strong> {todo.priority}</p>
      <p><strong>Status:</strong> {todo.status}</p>
      <p><strong>Due Date:</strong> {todo.dueDate}</p>

      <div className="actions">
        <Link to={`/todo?id=${todo.id}`}>
          <button>View</button>
        </Link>

        <button onClick={() => onEdit(todo)}>Edit</button>
        <button onClick={() => onDelete(todo.id)}>Delete</button>
      </div>
    </div>
  );
}

export default TodoCard;