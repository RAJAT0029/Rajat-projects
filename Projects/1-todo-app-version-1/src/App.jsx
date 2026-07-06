
import AppName from "./component/AppName";
import AddTodo from "./component/AddTodo";
import Todoitem1 from "./component/Todoitem1";
import Todoitem2 from "./component/Todoitem2";
import './App.css';
function App() {
  return <center className="todo-container">
    <AppName />
    <AddTodo />
    <div className="item-container">
      <Todoitem1 />
      <Todoitem2 />
      <Todoitem1 />
    </div>
  </center>
}

export default App;