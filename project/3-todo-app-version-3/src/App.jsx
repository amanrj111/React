import AddTodo from "./components/AddTodo";
import AppName from "./components/AppName";
import "./App.css";
// import TodoItems from "./components/TodoItems";
import TodoItems from "./components/todoItems";

function App() {
  const todoItems = [
    {
      name: "Buy Milk",
      dueDate: "4/10/202",
    },
    {
      name: "Go to college",
      dueDate: "4/10/202",
    },
    {
      name: "like us",
      dueDate: "Right Now",
    },
  ];

  return (
    <center className="todo-container">
      <AppName />
      <AddTodo />
      <TodoItems todoItems={todoItems}></TodoItems>
    </center>
  );
}

export default App;
