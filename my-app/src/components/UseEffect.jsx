import React, { useEffect, useState } from 'react'

const UseEffect = () => {



    const [count, setcount] = useState(0)

    useEffect(() =>{
        document.title = count
    }, [count])

  return (
    <>
    <div>UseEffect</div>

    <div>{count}</div>
    <button onClick={()=>setcount(count+1)}>Increase</button>
    <button onClick={()=>setcount(0)}>Reset</button>
    </>
  )
}

export default UseEffect