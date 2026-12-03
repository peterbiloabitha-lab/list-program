function List({ todos, deleteTodo, toggleTodo }) {
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <div className="todo-item" key={todo.id}>

          <span
            onClick={() => toggleTodo(todo.id)}
            className={todo.completed ? "completed" : ""}
          >
            {todo.completed ? "✅" : "⭕"} {todo.text}
          </span>

          <button onClick={() => deleteTodo(todo.id)}>
            Delete
          </button>

        </div>
      ))}
    </div>
  );
}

export default List;