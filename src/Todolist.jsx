import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

export default function TodoList() {
  let [todos, setTodos] = useState([{ task: "sample-task", id: uuidv4() , isDone:false }]);
  let [newTodo, setNewTodo] = useState("");

  let addNewTask = () => {
    setTodos((prevTodos) => {
      return [...prevTodos, { task: newTodo, id: uuidv4() ,isDone:false}];
    });
    setNewTodo("");
  };

  let updateTodoValue = (event) => {
    setNewTodo(event.target.value);
  };

  let deleteTodo = (id) => {
    let copy = todos.filter((todo) => todo.id !== id);
    setTodos(copy);
  };

  let UpperCaseAll = () => {
    let copy = todos.map((todo) => {
      return { ...todo, task: todo.task.toUpperCase() };
    });
    setTodos(copy);
  };

  let markAsdone = (id) => {
    let uppu = todos.map((todo) => {
      if (todo.id === id) {
        return { ...todo, isDone:true };
      } else {
        return todo;
      }
    });
    setTodos(uppu);
  };



  

  return (
    <div>
      <input
        placeholder="add a task"
        value={newTodo}
        onChange={updateTodoValue}
      />
      <br />
      <button onClick={addNewTask}>add task</button>
      <br />
      <br />
      <br />
      <br />
      <hr /> 
      <h1> TodoList </h1>
      <ul>
        {todos.map((todo) => {
          return (
            <li key={todo.id}>
              <span style={todo.isDone? {textDecorationLine:"Line-through"}:{}} >{todo.task}</span>
              &nbsp; &nbsp; &nbsp; &nbsp; &nbsp;
              <button onClick={() => deleteTodo(todo.id)}>delete</button>
              &nbsp;
              <button onClick={() => markAsdone(todo.id)}>Mark as Done</button>
            </li>
          );
        })}
      </ul>
      <br />
      <br />
      <button onClick={UpperCaseAll}>UpperCase All</button>
    </div>
  );
}