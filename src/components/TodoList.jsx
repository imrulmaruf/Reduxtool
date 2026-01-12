import { useDispatch, useSelector } from "react-redux";
import { deleteTodo, toggleTodo } from "../store/slice/todoSlice";

export default function TodoList() {
  const dispatch = useDispatch();
  const { todos, filter } = useSelector((state) => state.todos);

  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  return (
    <ul style={styles.list}>
      {visibleTodos.map((todo) => (
        <li
          key={todo.id}
          style={{
            ...styles.item,
            textDecoration: todo.completed ? "line-through" : "none",
            opacity: todo.completed ? 0.6 : 1,
          }}
        >
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => dispatch(toggleTodo(todo.id))}
            style={styles.checkbox}
          />
          <span>{todo.title}</span>
          <button
            onClick={() => dispatch(deleteTodo(todo.id))}
            style={styles.delete}
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}

const styles = {
  list: {
    padding: 0,
    margin: 0,
  },
  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px",
    borderRadius: "8px",
    marginBottom: "8px",
    backgroundColor: "#fff",
    boxShadow: "0 3px 6px rgba(0,0,0,0.05)",
    fontSize: "16px",
  },
  checkbox: {
    marginRight: "10px",
  },
  delete: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    fontSize: "16px",
  },
};
