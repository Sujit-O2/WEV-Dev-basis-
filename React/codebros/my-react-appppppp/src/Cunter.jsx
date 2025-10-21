import { useState } from "react"

function Counter(){
    const [a,seta]=useState(0)
    const add=()=>{
        seta(()=>{return a+1})
    }
    const Sub=()=>{
        seta(a=>a+1)
    }
    return<>
    <div className="containter">
        <p>Count: {a}</p><br/>
        <button onClick={add}>add</button>
        <button onClick={Sub}>sub</button>
    </div>
    </>

}
export default Counter