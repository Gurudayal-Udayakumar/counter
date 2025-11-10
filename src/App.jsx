import logo from "./logo.svg";
import "./App.css";
import { useState } from "react";
import { useRef } from "react";

function App() {
  const [count, setCount] = useState(0);
  const timerRef = useRef("");

  const onStartClick = () => {
    timerRef.current = setInterval(() => {
      setCount((count) => count + 1);
    }, 1000);
  };

  const onStopClick = () => {
    clearInterval(timerRef.current);
    console.log(timerRef.current);
  };

  return (
    <div className="timer">
      <div className="header">
        <h1>Counter</h1>
        <p>{count}</p>
      </div>

      <div className="button-group">
        <button onClick={onStartClick}>Start</button>
        <button onClick={onStopClick}>Stop</button>
      </div>
    </div>
  );
}

export default App;
