import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../app/store";
import { increment, decrement } from "../features/counter/counterSlice";

const CounterPanel: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const value = useSelector((state: RootState) => state.counter.value);

  return (
    <div className="toggle-panel">
      <h2>How high can you count?</h2>
      <div className="row">
        <button
          className="square-btn"
          onClick={() => dispatch(decrement())}
          aria-label="Decrement"
        >
          −
        </button>
        <button
          className="square-btn"
          onClick={() => dispatch(increment())}
          aria-label="Increment"
        >
          +
        </button>
      </div>
      <div className="counter-value">{value}</div>
    </div>
  );
};

export default CounterPanel;
