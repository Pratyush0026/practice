import React from "react";
import MoneyContext from "./MoneyContext";
import { useContext } from "react";

const Citizens = () => {
  console.log(useContext(MoneyContext));
  const data = useContext(MoneyContext)
  return( <>

  <div>{data.money}</div>
  
  </>
  )
};

export default Citizens;
