import React from "react";
import { useState } from "react";
import TodoList from "./TodoList";
import DailyPlanner from "./DailyPlanner";
import Motivation from "./Motivation";
import PomodoroTimer from "./PomodoroTimer";
import { FPcontext } from "../context/FullPageContext";
import { useContext } from "react";

const FullPage = (props) => {
  
  const { isFpActive, setisFpActive } = useContext(FPcontext);
  return (
    <div>
      {isFpActive ? (
        props.target == "todo-list" ? (
          <TodoList />
        ) : props.target == "daily-planner" ? (
          <DailyPlanner />
        ) : props.target == "motivation" ? (
          <Motivation />
        ) : props.target == "pomodoro-time" ? (
          <PomodoroTimer />
        ) : (
          ""
        )
      ) : (
        ""
      )}
    </div>
  );
};

export default FullPage;
