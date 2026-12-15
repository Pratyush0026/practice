import React, { useRef, useState } from "react";

const ContolUncontrolled = () => {
  //control
  const [value, setvalue] = useState("");

  //uncontrol
  const inputRef = useRef(null);
  const handleClick = () => alert(inputRef.current.value);

  return (
    <div>
      {/* controlled component  */}
      <h1>Control</h1>
      <input value={value} onChange={(e) => setvalue(e.target.value)} />
      <h2>{value}</h2>

      {/* uncontrolled component */}
      <h1>Uncontrolled</h1>
      <h1>Control</h1>
      <input ref={inputRef} />
      <button onClick={handleClick}>Show value</button>
    </div>
  );
};

export default ContolUncontrolled;
