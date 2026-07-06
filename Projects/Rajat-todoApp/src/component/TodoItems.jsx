import TodoItem  from "./TodoItem";
import styles from './TodoItems.module.css';
const TodoItems = ({ todoItems , onDeleteClick}) => {
  return (<div className={styles["item-container"]}>
      {todoItems.map((item) => {
        return <TodoItem key={item.todoName} todoName={item.todoName} todoDate={item.todoDate} onDeleteClick={onDeleteClick} />   
      })}
    </div>
  ) 
};
  
export default TodoItems; 