import { useState } from "react";
import Form from "./components/Form";
import List from "./components/List";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);

  const addTodo = (task) => {
    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false
    };

    setTodos([...todos, newTodo]);
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <div className="app">
      <div className="todo-container">

        <h1>My Todo List</h1>
        <p>Manage Your Daily Tasks</p>

        <Form addTodo={addTodo} />

        <List
          todos={todos}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}
        />

        <h4>Total Tasks: {todos.length}</h4>

      </div>
    </div>
  );
}

export default App;