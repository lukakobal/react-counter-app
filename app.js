import { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [count, setCount] = useState(0);

  console.log("RENDER");

  useEffect(() => {
    console.log("useEffect AFTER RENDER");
  });

  return (
    <div className="app">
      <h1>React useEffect – Osnove</h1>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Povečaj</button>
    </div>
  );
}
