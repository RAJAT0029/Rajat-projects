
import AppName from "./component/AppName";
import AddTodo from "./component/AddTodo";
import Todoitem from "./component/TodoItem";  
import TodoItems from "./component/TodoItems";
import WelcomeMessage from "./component/WelcomeMessage";
import { useState } from "react";  
import './App.css';
import { TodoItemsContext } from "./store/todo-items-store";
function App() {
  const [todoItems, setTodoItems] = useState([]);

  const handleNewItem=(itemName, itemDate) => {
    setTodoItems((currValue)=>[
      ...currValue,
      {
        todoName: itemName,
        todoDate: itemDate
      }
    ]);
    // jo pada h wo + add new TodoItem kr dia
  }; 

  const handleDeleteItem = (todoItemName) => {  
    const newTodoItems = todoItems.filter(
      (item) => item.todoName !== todoItemName
        );
    setTodoItems(newTodoItems);
  };

  const defaultTodoItems = [
    {
      todoName: "Learn React",
      todoDate: "2024-06-01"
    }
  ];
  return (
    <TodoItemsContext.Provider value={todoItems}>
    <center className="todo-container">
    <AppName /> 
    <AddTodo onNewItem={handleNewItem} />
    <WelcomeMessage todoItems={todoItems} />
    <TodoItems todoItems={todoItems} onDeleteClick={handleDeleteItem}/>
  </center> 
  </TodoItemsContext.Provider>
  );
}

export default App;