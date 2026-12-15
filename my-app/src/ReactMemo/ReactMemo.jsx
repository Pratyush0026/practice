import React, { useState } from "react";

const ChildComponent = React.memo(({ name }) => {
  return <h1>Hello, {name}</h1>;
});

const ReactMemo = () => {
  const [name, setname] = useState("pratyush");
  return (
    <div>
      <h1>This is react Memo</h1>
      <ChildComponent name={name} />
      <button onClick={() => setname("om")}>Change name</button>
    </div>
  );
};

export default ReactMemo;
