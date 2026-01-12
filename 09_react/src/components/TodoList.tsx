type TodoListProps = {
  items: { id: string; text: string }[];
  deleteTodoHandler: (todoId: string) => void;
};

const TodoList: React.FC<TodoListProps> = (props) => {
  return (
    <div>
      {props.items.map((todo) => (
        <div className="card" key={todo.id}>
          <div className="cardHeader">
            <div className="cardTitle">{todo.text}</div>
            <button onClick={() => props.deleteTodoHandler(todo.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoList;
