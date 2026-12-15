import React, { useCallback, useState } from "react";

const UseCallBack = () => {
  const [count, setCount] = useState(0);
  const increment = useCallback(() => {
    setCount(prev=>prev+1)
  }, []);

  return (
    <div>
      <p>count: {count}</p>
      <button onClick={increment}>Increment</button>
    </div>
  );
};

export default UseCallBack;
