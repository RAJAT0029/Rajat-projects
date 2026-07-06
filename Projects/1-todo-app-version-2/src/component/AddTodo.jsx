import { useState,useRef} from "react";
import { FaPlus } from "react-icons/fa";
function AddTodo({ onNewItem }) {
  const todoNameElement = useRef();
  const todoDateElement = useRef();

  const handleAddButtonClicked = (event) => {
    event.preventDefault();
    const todoName = todoNameElement.current.value;
    const todoDate = todoDateElement.current.value;
    todoNameElement.current.value = "" ;
    todoDateElement.current.value = "";
    onNewItem(todoName, todoDate);  
  };

  return  <div class="container ">
  <form class="row" rk-row onSubmit={handleAddButtonClicked}> 

    <div class="col-6">
      <input type="text" 
      ref={todoNameElement} 
      placeholder="Enter todo here" />
    </div>
    <div class="col-4">
      <input type="date"
       ref={todoDateElement}
       name="" id=""  />
    </div>
    <div class="col-2">
      <button type="submit" class="btn btn-success rk-button"> <FaPlus size={16} /></button>
    </div>
  </form>    
  
  </div>
}

export default AddTodo;