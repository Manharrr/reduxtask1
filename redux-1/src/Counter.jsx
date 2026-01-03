import React from "react";
import { increment, decrement, reset } from "./one/countSlice";
import { useSelector, useDispatch } from "react-redux";

function Counter() {
  const dispatch = useDispatch();
  const count = useSelector((state) => state.counter.value);
    const handle=()=>{
        if(count<=0)return 0;
        dispatch(decrement())
    }
  return (
    <div>
      <h1>Counter</h1>
      <h3>{count}</h3>

      <button onClick={() => dispatch(increment())}>ADD</button>
      <button onClick={handle}>MINUS</button>
      <button onClick={() => dispatch(reset())}>RESET</button>
    </div>
  );
}

export default Counter;
