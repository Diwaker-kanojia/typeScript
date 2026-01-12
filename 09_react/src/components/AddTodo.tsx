import { useState, type ChangeEvent, type FormEvent } from "react";

type AddTodoProps = {
  addToHandler: (text: string) => void;
};
const AddTodo = ({ addToHandler }: AddTodoProps) => {
  const [text, setText] = useState<string>("");

  const handleTextChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setText(e.target.value);
  };

  const handleSubmit = (e: FormEvent): void => {
    e.preventDefault();
    addToHandler(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form" action="">
      <input
        value={text}
        type="text"
        placeholder="Add Task.."
        onChange={handleTextChange}
      />
      <button>Add</button>
    </form>
  );
};

export default AddTodo;
