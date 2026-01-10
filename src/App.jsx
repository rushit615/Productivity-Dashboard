import "./App.css";
import FullPage from "./components/FullPage";
import { useState } from "react";
import { FPcontext } from './context/FullPageContext'
import { useContext } from 'react'

function App() {
const [first, setfirst] = useState('')

 const {isFpActive,setisFpActive}=useContext(FPcontext) 

function clickHandler(e){
 setfirst(e.target.className)
setisFpActive(true)

}
console.log(first);



  return (
    <>
    <FullPage target={first} />
      <div id="main">
        <section  className={isFpActive ? "all-Cards blurred":"all-Cards" }>
          <div onClick={clickHandler} className="todo-list">
            <img className="helllllllllo"
              src="https://images.unsplash.com/photo-1614556893470-3ef5654c7c54?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8M2QlMjBwYWdlJTIwYW5kJTIwcGVuJTIwaW1hZ2V8ZW58MHx8MHx8fDA%3D"
              alt="NO Image"
            />
            <span>To-Do List</span>
          </div>
          <div onClick={clickHandler} className="daily-planner">
            <img
              src="https://img.freepik.com/premium-vector/3d-calendar-marked-date-time-reminder-day-purple-background-calendar-with-clock-schedule-appointment-event-day-holiday-planning-3d-alarm-clock-icon-vector-render-illustration_412828-1607.jpg"
              alt="NO Image"
            />

            <span>Daily Planner</span>
          </div>
          <div onClick={clickHandler} className="motivation">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuspla17YCeR-dtL00l3auvb2RSwR6yv0CdA&s"
              alt=""
            />
            <span>Motivation</span>
          </div>
          <div onClick={clickHandler} className="pomodoro-time">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcTjqWR6MeKnHST7oPDfyuRMo8Se9UpLNYdA&s"
              alt=""
            />
            <span>Pomodoro Time</span>
          </div>
          <div onClick={clickHandler} className="daily-tasks">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7j57pmR6N1qse3yUbLLOl2LY2hb63_hPJ0w&s"
              alt=""
            />
            <span>Daily Goals</span>
          </div>
        </section>
        
      </div>
    </>
  );
}

export default App;
