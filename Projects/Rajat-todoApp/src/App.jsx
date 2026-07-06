
import AppName from "./component/AppName";
import AddTodo from "./component/AddTodo";
import Todoitem from "./component/TodoItem";  
import TodoItems from "./component/TodoItems";
import WelcomeMessage from "./component/WelcomeMessage";
import { useState } from "react";  
import './App.css';
function App() {
  const [todoItems, setTodoItems] = useState([]);

  const handleNewItem=(itemName, itemDate) => {
    const newTodoItem = { 
      todoName: itemName,
      todoDate: itemDate
    };
    setTodoItems([...todoItems, newTodoItem]);
    // jo pada h wo + add new TodoItem kr dia
  }; 

  const handleDeleteItem = (todoItemName) => {  
    const newTodoItems = todoItems.filter(
      (item) => item.todoName !== todoItemName
        );
    setTodoItems(newTodoItems);
  };

  return <center className="todo-container">
    <AppName /> 
    <AddTodo onNewItem={handleNewItem} />
    {todoItems.length === 0 && <WelcomeMessage ></WelcomeMessage>}
    <TodoItems todoItems={todoItems} onDeleteClick={handleDeleteItem}/>
  </center> 
}

export default App;