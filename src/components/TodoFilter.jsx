import { useDispatch, useSelector } from "react-redux";
import { setFilter } from "../store/slice/todoSlice";

export default function TodoFilter() {
  const dispatch = useDispatch();
  const filter = useSelector((state) => state.todos.filter);

  return (
    <div style={styles.container}>
      {["all", "active", "completed"].map((type) => (
        <button
          key={type}
          onClick={() => dispatch(setFilter(type))}
          style={{
            ...styles.button,
            fontWeight: filter === type ? "bold" : "normal",
            backgroundColor: filter === type ? "#4f46e5" : "#fff",
            color: filter === type ? "#fff" : "#4f46e5",
          }}
        >
          {type.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  button: {
    padding: "5px 15px",
    borderRadius: "20px",
    border: "1px solid #4f46e5",
    cursor: "pointer",
    transition: "0.2s",
  },
};
