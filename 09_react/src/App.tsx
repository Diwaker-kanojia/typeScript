import { useState } from "react";
import AddTodo from "./components/AddTodo";
import TodoList from "./components/TodoList";

interface Todo {
  id: string;
  text: string;
}
const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addToHandler = (text: string) => {
    const id: string = Math.random().toString();
    setTodos((prev) => [...prev, { id, text }]);
  };

  const deleteTodoHandler = (todoId: string): void => {
    const newTodo = todos.filter((todo: Todo) => todo.id != todoId);
    setTodos(newTodo);
  };
  return (
    <div>
      <AddTodo addToHandler={addToHandler} />
      <TodoList items={todos} deleteTodoHandler={deleteTodoHandler} />
    </div>
  );
};

export default App;
