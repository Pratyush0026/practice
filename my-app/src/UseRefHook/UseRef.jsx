import React, { useRef } from "react";

const UseRef = () => {
  const divRef = useRef(null);

  const toggleColor = () => {
    divRef.current.style.backgroundColor = "blue";
    divRef.current.style.color = "white";

  };

  return (
    <div
      ref={divRef}
      style={{
        backgroundColor: "yellow",
        height: "100px",
        width: "100px",
        padding: "18px",
        color: "#000000",
        fontWeight: "bold",
      }}
    >
      chnage my bg color!
      <button onClick={toggleColor}>chnage color</button>
    </div>
  );
};

export default UseRef;
