import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Todos() {
  const [todos, setTodos] = useState([]);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => setTodos(data.slice(0, 10)));
  }, []);

  return (
    <div style={{maxWidth: "900px", margin: "30px auto", padding: "20px"}}>
      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px"}}>
        <h2>Todos</h2>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div style={{display: "grid", gridTemplateColumns: "repeat(1, 1fr)", gap: "16px"}}>
        {todos.map((todo) => (
          <Link
            key={todo.id}
            to={`/todos/${todo.id}`}
            className="card"
            style={{border: "1px solid #ddd", borderRadius: "10px", padding: "16px", background: "#fff", color: "#333"}}
          >
            {todo.title} - {todo?.completed ? "True" : "False"}
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Todos;
