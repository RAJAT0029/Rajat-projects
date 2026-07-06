import { useRef } from "react";
import { FaPlus } from "react-icons/fa";

function AddTodo({ onNewItem }) {
  const todoNameElement = useRef();
  const todoDateElement = useRef();

  const handleAddButtonClicked = (event) => {
    event.preventDefault();

    const todoName = todoNameElement.current.value;
    const todoDate = todoDateElement.current.value;

    onNewItem(todoName, todoDate);

    // Clear inputs after adding
    todoNameElement.current.value = "";
    todoDateElement.current.value = "";
  };

  return (
    <div className="container">
      <form className="row rk-row" onSubmit={handleAddButtonClicked}>
        <div className="col-6">
          <input
            type="text"
            ref={todoNameElement}
            placeholder="Enter todo here"
          />
        </div>

        <div className="col-4">
          <input
            type="date"
            ref={todoDateElement}
          />
        </div>

        <div className="col-2">
          <button type="submit" className="btn btn-success rk-button">
            <FaPlus size={16} />
          </button>
        </div>
      </form>
    </div>
  );  
}

export default AddTodo;