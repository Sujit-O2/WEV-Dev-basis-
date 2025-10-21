import { useState } from "react"

function MyConp4(){
    const [count,setCount]=useState(0)

 
    return<>
    <p>count: {count}</p>
    <button onClick={()=>{setCount(c=>c+1)}}>Add</button>
    
    </>
}