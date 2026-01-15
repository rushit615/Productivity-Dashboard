import React from "react";
import "./DailyPlanner.css";
import { useContext, useState } from "react";

import { FPcontext } from "../context/FullPageContext";
import { useEffect } from "react";
const DailyPlanner = () => {
  const { isFpActive, setisFpActive } = useContext(FPcontext);
  const times = [
    "5:00 AM - 6:00 AM",
    "6:00 AM - 7:00 AM",
    "7:00 AM - 8:00 AM",
    "8:00 AM - 9:00 AM",
    "9:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 1:00 PM",
    "1:00 PM - 2:00 PM",
    "2:00 PM - 3:00 PM",
    "3:00 PM - 4:00 PM",
    "4:00 PM - 5:00 PM",
    "5:00 PM - 6:00 PM",
    "6:00 PM - 7:00 PM",
    "7:00 PM - 8:00 PM",
    "8:00 PM - 9:00 PM",
    "10:00 PM - 11:00 PM",
    "11:00 PM - 12:00 PM",
    
  ];
  const [allTasks, setallTasks] = useState(
    times.map((t) => ({ time: t, title: "" }))
  );
  localStorage.setItem("daily", JSON.stringify(allTasks));

  const [title, setTitle] = useState("");
useEffect(
 ()=>
  setallTasks(JSON.parse(localStorage.getItem("daily")) || [])
,[])
  function inputHandler(e,value) {
    
    setallTasks((prev) =>
      prev.map((t, i) =>
        i == e.target.id ? { ...t, title: value } : t
  )
);
localStorage.setItem("daily", JSON.stringify(allTasks));
  }

  return (
    <>
      <div className="Daily-planner">
        <div className="daily-header">
          <div className="daily-title">
            <p>Plan Your Shit Here</p>
          </div>
          <div  className="close-btn-p" onClick={() => setisFpActive(false)}>
            <button>&#10005;</button>
          </div>
        </div>

        <div className="daily-content-wrapper">
          <div className="daily-tasks">
            {allTasks.map((task, idx) => (
              <div key={idx} className="task">
                <p className="time">{task?.time}</p>

                <input
                  id={idx}
                  value={task?.title || ""}
                  onChange={(e) => inputHandler(e, e.target.value)}
                  className="title"
                  type="text"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default DailyPlanner;
