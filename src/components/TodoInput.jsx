import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../store/slice/todoSlice";

export default function TodoInput() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const addTask = () => {
    if (!text.trim()) return;
    dispatch(addTodo(text.trim()));
    setText("");
  };

  return (
    <div style={styles.inputContainer}>
      <input
        type="text"
        placeholder="Enter a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={styles.input}
        onKeyDown={(e) => e.key === "Enter" && addTask()}
      />
      <button onClick={addTask} style={styles.button}>
        Add
      </button>
    </div>
  );
}

const styles = {
  inputContainer: {
    display: "flex",
    marginBottom: "15px",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px 0 0 8px",
    border: "1px solid #ccc",
    outline: "none",
    fontSize: "16px",
  },
  button: {
    padding: "10px 15px",
    border: "none",
    backgroundColor: "#4f46e5",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    borderRadius: "0 8px 8px 0",
    transition: "0.2s",
  },
};
