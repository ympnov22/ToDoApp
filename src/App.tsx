import { useState } from "react";
import "./App.css";

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

const initialTodos: Todo[] = [
  { id: 1, text: "買い物リストを作る", completed: false },
  { id: 2, text: "Reactの課題を進める", completed: true },
];

function App() {
  const [inputValue, setInputValue] = useState("");
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  const completedCount = todos.filter((todo) => todo.completed).length;

  const addTodo = () => {
    const trimmedValue = inputValue.trim();

    if (!trimmedValue) {
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      text: trimmedValue,
      completed: false,
    };

    setTodos((currentTodos) => [newTodo, ...currentTodos]);
    setInputValue("");
  };

  const toggleTodo = (id: number) => {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      addTodo();
    }
  };

  return (
    <main className="app">
      <section className="todo-card">
        <header className="todo-header">
          <div>
            <p className="eyebrow">Simple Todo</p>
            <h1>やることリスト</h1>
          </div>
          <div className="todo-stats">
            <span>全体: {todos.length}</span>
            <span>完了: {completedCount}</span>
          </div>
        </header>

        <div className="todo-input-row">
          <input
            type="text"
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="やることを入力"
            aria-label="やることを入力"
          />
          <button type="button" onClick={addTodo}>
            追加
          </button>
        </div>

        <ul className="todo-list">
          {todos.length === 0 ? (
            <li className="empty-state">まだToDoはありません。</li>
          ) : (
            todos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <button
                  type="button"
                  className={`toggle-button ${todo.completed ? "is-done" : ""}`}
                  onClick={() => toggleTodo(todo.id)}
                  aria-label={
                    todo.completed ? "未完了に戻す" : "完了として切り替える"
                  }
                >
                  {todo.completed ? "完了" : "未完了"}
                </button>
                <span className={todo.completed ? "todo-text is-done" : "todo-text"}>
                  {todo.text}
                </span>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => deleteTodo(todo.id)}
                >
                  削除
                </button>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}

export default App;
