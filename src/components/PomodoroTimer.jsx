import "./PomodoroTimer.css";
import { FPcontext } from "../context/FullPageContext";
import { useContext, useEffect, useState } from "react";

const PomodoroTimer = () => {
  const { isFpActive, setisFpActive } = useContext(FPcontext);
  const [totalTime, setTotalTime] = useState(1500);
  const [running, setRunning] = useState(false);
  const [session, setsession] = useState("Focus Bro");

  useEffect(() => {
    if (session == "Take a Break" && totalTime == 0) {
      setTotalTime(300);
    } else if (session == "Focus Bro" && totalTime == 0) {
      setTotalTime(1500);
    }
    if (!running) return;

    var interval = setInterval(async function getDate(params) {
      setTotalTime((prev) => {
        if (prev <= 0) {
          setRunning(false);
          setsession(() =>
            session == "Focus Bro" ? "Take a Break" : "Focus Bro"
          );

          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [running]);

  return (
    <>
      <div className="pomodoro">
        <div className="pomo-header">
          <p className="title">Let's Track Your Session</p>
          <div className="close-btn-p" onClick={() => setisFpActive(false)}>
            <button>&#10005;</button>
          </div>
        </div>

        <div className="pomo-body">
          <div className="session-status">{session}</div>
          <div className="clock">
            {String(Math.floor(totalTime / 60)).padStart('2','0')}:{String(totalTime % 60).padStart('2','0')}
          </div>
          <div className="controls">
            <button onClick={() => setRunning(true)} className="btn">
              Start
            </button>
            <button onClick={() => setRunning(false)} className="btn">
              Pause
            </button>
            <button
              onClick={() => {
                setTotalTime(1500);
                setRunning(false);
              }}
              className="btn"
            >
              ReSeT
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PomodoroTimer;
