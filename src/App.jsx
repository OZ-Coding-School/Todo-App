import { useRef, useState, forwardRef } from "react";
import "./App.css";

function App() {
  const [todoList, setTodoList] = useState([
    { id: 0, content: "123" },
    { id: 1, content: "코딩 공부하기" },
    { id: 2, content: "잠 자기" },
  ]);
  const scrollRef = useRef(null);
  const handleScroll = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="Todo-container">
      <header className="Todo-header">
        <h1>Todo-List</h1>
      </header>
      <main className="Todo-main">
        <hr />
        <TodoList
          todoList={todoList}
          setTodoList={setTodoList}
          ref={scrollRef}
        />
        <hr />
        <TodoInput
          todoList={todoList}
          setTodoList={setTodoList}
          handleScroll={handleScroll}
        />
      </main>
    </div>
  );
}

function TodoInput({ todoList, setTodoList, handleScroll }) {
  const [inputValue, setInputValue] = useState("");

  return (
    <>
      <input
        value={inputValue}
        onChange={(event) => setInputValue(event.target.value)}
        className="create-input"
      />
      <button
        onClick={() => {
          if (inputValue === "") return;
          const newTodo = { id: Number(new Date()), content: inputValue };
          const newTodoList = [newTodo, ...todoList];
          setTodoList(newTodoList);
          setInputValue("");
          handleScroll();
        }}
        className="create-btn"
      >
        추가하기
      </button>
    </>
  );
}

const TodoList = forwardRef(({ todoList, setTodoList }, ref) => {
  return (
    <ul ref={ref}>
      {todoList.map((todo) => (
        <Todo key={todo.id} todo={todo} setTodoList={setTodoList} />
      ))}
    </ul>
  );
});

function Todo({ todo, setTodoList }) {
  const [inputValue, setInputValue] = useState("");
  const [isHidden, setIsHidden] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  return (
    <li>
      <span className={`li-text ${isCompleted ? "completed" : null}`}>
        {todo.content}
      </span>
      <span className="li-buttons">
        <input
          className={isHidden ? "hidden" : null}
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
        />
        <button
          onClick={() => {
            setIsHidden((prev) => !prev);
            if (inputValue === "") return;
            setTodoList((prev) =>
              prev.map((el) =>
                el.id === todo.id ? { ...el, content: inputValue } : el
              )
            );
            setInputValue("");
          }}
          className="update-btn"
        >
          수정
        </button>
        <button
          onClick={() => {
            setTodoList((prev) => {
              return prev.filter((el) => el.id !== todo.id);
            });
          }}
          className="delete-btn"
        >
          삭제
        </button>
        <button
          onClick={() => setIsCompleted((prev) => !prev)}
          className="complete-btn"
        >
          완료
        </button>
      </span>
    </li>
  );
}

export default App;
