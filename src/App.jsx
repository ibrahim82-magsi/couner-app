import React, { useState } from "react";

const counterApp = () => {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };
  const decrease = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };
  const reset = () =>{
    setCount(0);
  }

  return (
    <>
    <h1>Counter App</h1>
    <button onClick={increase}>+</button>
    <h1>{count}</h1>
    <button onClick={decrease}>-</button>
    <button onClick={reset}>Reset</button>

    </>
  );
};

export default counterApp;
