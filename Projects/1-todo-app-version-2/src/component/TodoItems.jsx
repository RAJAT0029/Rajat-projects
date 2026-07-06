import { useContext } from "react";
import TodoItem from "./TodoItem";
import { TodoItemsContext } from "../store/todo-items-store";
import styles from './TodoItems.module.css';

const TodoItems = ({ onDeleteClick }) => {
  const todoItems = useContext(TodoItemsContext);

  return (
    <div className={styles["item-container"]}>
      {todoItems.map((item) => {
        return (
          <TodoItem
            key={item.todoName}
            todoName={item.todoName}
            todoDate={item.todoDate}
            onDeleteClick={onDeleteClick}
          />
        );
      })}
    </div>
  );
};

export default TodoItems;