import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { decrement, increment } from "../../redux/slices/userSlice.js";

export const Home = () => {
  const user = useSelector((state) => state.user.value);
  const dispatch = useDispatch();

  return (
    <div>
      Home
      <div>{user}</div>
      <button onClick={() => dispatch(increment())}> inc </button>
      <br />
      <button onClick={() => dispatch(decrement())}> dec </button>
    </div>
  );
};

export default Home;
