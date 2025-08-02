import { useReducer, useState } from "react";
import "./TodoList.css";

const ACTIONS = {
  ADD_TODO: "add-todo",
  TOGGLE_TODO: "toggle-todo",
  DELETE_TODO: "delete-todo",
};

function reducer(todos, action) {
  switch (action.type) {
    case ACTIONS.ADD_TODO:
      return [...todos, newTodo(action.payload.name, action.payload.priority)];
    case ACTIONS.TOGGLE_TODO:
      return todos.map((todo) => {
        if (todo.id === action.payload.id) {
          return { ...todo, complete: !todo.complete };
        }
        return todo;
      });
    case ACTIONS.DELETE_TODO:
      return todos.filter((todo) => todo.id !== action.payload.id);
    default:
      return todos;
  }
}

function newTodo(name, priority) {
  return { id: Date.now(), name: name, priority: priority, complete: false };
}

const TodoList = () => {
  const [todos, dispatch] = useReducer(reducer, []);
  const [name, setName] = useState("");
  const [priority, setPriority] = useState("medium");

  function handleSubmit(e) {
    e.preventDefault();
    if (name.trim() === "") return;
    dispatch({
      type: ACTIONS.ADD_TODO,
      payload: { name: name, priority: priority },
    });
    setName("");
  }

  return (
    <div className="todo-app">
      <form onSubmit={handleSubmit} className="todo-form">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Thêm "
          className="todo-input"
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="todo-priority"
        >
          <option value="high">Cao</option>
          <option value="medium">Vừa</option>
          <option value="low">Thấp</option>
        </select>
        <button type="submit">Thêm</button>
      </form>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className={`todo-item ${todo.complete ? "complete" : ""}`}
          >
            <span
              className={`priority-indicator priority-${todo.priority}`}
            ></span>
            <span className="todo-name">{todo.name}</span>
            <div className="todo-actions">
              <button
                onClick={() =>
                  dispatch({
                    type: ACTIONS.TOGGLE_TODO,
                    payload: { id: todo.id },
                  })
                }
                className="toggle-btn"
              >
                {todo.complete ? "Undo" : "Done"}
              </button>
              <button
                onClick={() =>
                  dispatch({
                    type: ACTIONS.DELETE_TODO,
                    payload: { id: todo.id },
                  })
                }
                className="delete-btn"
              >
                Xóa
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
