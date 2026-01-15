import React from "react";
import { useState } from "react";
import "./TodoList.css";
import { FPcontext } from '../context/FullPageContext'
import { useContext } from 'react'


const TodoList = (props) => {
   const {isFpActive,setisFpActive}=useContext(FPcontext) 

  const [Todo, setTodo] = useState(JSON.parse(localStorage.getItem("todo")) || []);
  var [title, setTitle] = useState("");
  var [desc, setDesc] = useState("");
  var [imp, setImp] = useState(false);

  function submitHandler(e) {
    
    e.preventDefault();
    
    if (!title.trim() || !desc.trim()) return;
    
    setTodo((prev) => [...prev, {id: Date.now(), title, desc, imp,}]);

    localStorage.setItem(
      "todo",
      JSON.stringify([...Todo])
    );
    setTitle("");
    setDesc("");
    setImp(false);
  }

  function deleteHandler(e) {
    console.log(e.target.id);
    
    var updatedTodo = Todo.filter((task) =>task.id != e.target.id);
    setTodo(updatedTodo);
     localStorage.setItem(
      "todo",
      JSON.stringify(updatedTodo)
    );
  }

  return (
    <>
    <div className="todo-visible2"></div>
      <div className="todo-visible">
        <div className="title">
          <p>Make your day Organised</p>
        </div>
        <div onClick={()=>
          setisFpActive(false)
        } className="close-btn-p">
          <button>&#10005;</button>
        </div>
        <div className="todo-content">
          <div className="create-task">
            <form
              onSubmit={(e) => submitHandler(e)}
              className="todo-form"
              action=""
            >
              <input
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                }}
                className="todo-title"
                type="text"
                name=""
                id=""
                placeholder="Add Title"
              />
              <textarea
                value={desc}
                onChange={(e) => {
                  setDesc(e.target.value);
                }}
                className="todo-desc"
                name=""
                id=""
              ></textarea>
              <div className="imp">
                <input
                  checked={imp}
                  onChange={(e) => {
                    setImp(e.target.checked);
                  }}
                  className="todo-imp"
                  type="checkbox"
                  name="imp"
                  id="imp"
                />
                <label className="imp-text" htmlFor="imp">
                  Important
                </label>
              </div>
              <button className="todo-create-btn">Add Task</button>
            </form>
          </div>
          <div className="task-list">
            {Todo.map((task) => (
              <div key={task.id} className="dummy-data">
                <span>{task.title}</span>
               {
                task.imp?<span  id="imp">*</span>:''
               }
                <button id={task.id} onClick={(e) => deleteHandler(e)}>Smash It</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default TodoList;
