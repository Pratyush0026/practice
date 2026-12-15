import React, { useState } from 'react'

const Counter = () => {
    const [counter, setcounter] = useState(0)
  return (<>
    <div>{counter}</div>
    <button onClick={()=>setcounter(counter+1)}>Increase</button>
    <button onClick={()=>setcounter(0)}>Reset</button>

    </>
  )
}

export default Counter