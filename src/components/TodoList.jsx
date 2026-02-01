import { useState } from "react";

function TodoList(){
  
  const [todos, setTodos] = useState([]);

  const [input, setInput] = useState("");

  function addTodo(){
    if (input === "" || input.trim() === ""){
        alert("Todo cannot be empty!");
    } else {
  setTodos([...todos, input]);
  setInput("");
    }
    };

  function deleteTodo(index){
    const updatedTodos = todos.filter((_, i) => i !== index);
    setTodos(updatedTodos);
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input type="text" placeholder="Enter a todo" value={input} onChange={(event) => setInput(event.target.value)}/>

      <button onClick={addTodo}>Add</button>
        
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            {todo}
            <button onClick={() => deleteTodo(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoList;
