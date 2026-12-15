import React, { useMemo, useState } from "react";

const UseMemoHook = () => {
  const [count, setcount] = useState(0);

  const doubleCount = useMemo(() => {
    console.log("running use memo");
    return count * 2;
  }, [count]);
  return (
    <div>
      <p>Count:{count}</p>
      <p>Double: {doubleCount}</p>

      <button onClick={() => setcount(count + 1)}>Increase count</button>
    </div>
  );
};

export default UseMemoHook;
