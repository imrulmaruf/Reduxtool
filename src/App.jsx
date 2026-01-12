import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import TodoFilter from "./components/TodoFilter";

export default function App() {
  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>📝 My To-Do App</h2>
      <TodoInput />
      <TodoFilter />
      <TodoList />
    </div>
  );
}

const styles = {
  container: {
    width: "400px",
    margin: "50px auto",
    padding: "30px",
    borderRadius: "15px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
    background: "linear-gradient(135deg, #f6f8f9, #e2e8f0)",
    fontFamily: "Arial, sans-serif",
  },
  heading: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#333",
  },
};
