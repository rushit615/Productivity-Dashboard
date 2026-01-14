import React, { useEffect, useState } from "react";
import "./Motivation.css";
import { FPcontext } from "../context/FullPageContext";
import { useContext } from "react";
import axios from "axios";
const Motivation = () => {
  const { isFpActive, setisFpActive } = useContext(FPcontext);
  const [Quote, setQuote] = useState([
    {
      quote: "Trying to define yourself is like trying to bite your own teeth.",
      author: "Alan Watts",
    },
    {
      quote:
        "Love doesn't need reason. It speaks from the irrational wisdom of the heart.",
      author: "Deepak Chopra",
    },
    {
      quote:
        "The more you extend kindness to yourself, the more it will become your automatic response to others.",
      author: "Wayne Dyer",
    },
    {
      quote:
        "Do the hard jobs first. The easy jobs will take care of themselves.",
      author: "Dale Carnegie",
    },
    {
      quote: "Be mindful. Be grateful. Be positive. Be true. Be kind.",
      author: "Roy T. Bennett",
    },
    {
      quote:
        "Leaders spend 5% of their time on the problem & 95% of their time on the solution. Get over it & crush it!",
      author: "Tony Robbins",
    },
    {
      quote:
        "To accomplish big things, I am convinced you must first dream big dreams.",
      author: "Conrad Hilton",
    },
    {
      quote:
        "The traveler sees what he sees. The tourist sees what he has come to see.",
      author: "Gilbert Chesterton",
    },
    {
      quote:
        "Do not anticipate trouble, or worry about what may never happen. Keep in the sunlight.",
      author: "Benjamin Franklin",
    },
    {
      quote:
        "Great minds discuss ideas. Average minds discuss events. Small minds discuss people.",
      author: "Eleanor Roosevelt",
    },
  ]);

  var rand = Math.floor(Math.random() * 10);

  return (
    <>
      <div className="moti-container"></div>
      <div className="moti-container2">
    <div className="close-btn-m" onClick={() => setisFpActive(false)}>
            <button>&#10005;</button>
          </div>
        <div className="header">
          <p>Daily Dose of Motivation</p>
        </div>
        <div className="quote">
          <p>{Quote[rand].quote}</p>
        </div>
        
        <div className="author">
          <p>{"- "+Quote[rand].author}</p>
        </div>
      </div>
    </>
  );
};

export default Motivation;
