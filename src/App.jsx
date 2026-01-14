import "./App.css";
import FullPage from "./components/FullPage";
import { useState } from "react";
import { FPcontext } from "./context/FullPageContext";
import { useContext } from "react";

function App() {
  const [first, setfirst] = useState("");

  const { isFpActive, setisFpActive } = useContext(FPcontext);

  function clickHandler(e) {
    setfirst(e.target.className);
    setisFpActive(true);
  }
  console.log(first);

  return (
    <>
      <div className="nav">
        <p>Productivity Dashboard</p>
        <button className="theme">Theme</button>
      </div>
      <FullPage target={first} />
      <div id="main">
        <section className={isFpActive ? "all-Cards blurred" : "all-Cards"}>
          <div className="top">
            <div className="weather">
              <div className="left">
                <div className="date">4 may, 2026</div>
                <div className="day-time">sunday, 11:11:11 AM</div>
                <div className="loc">Gujarat</div>
              </div>
              <div className="right">
                <div className="temp">20 C</div>
              </div>
            </div>
          </div>
          <div className="bottom">
            <div onClick={clickHandler} className="todo-list">
              <img
                className="helllllllllo"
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
          </div>
        </section>
      </div>
    </>
  );
}

export default App;
