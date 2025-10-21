import { useState } from "react"

function Color(){
    const [color,setCol]=useState("#bd3232ff")
    const hendleColor=(e)=>{
        setCol(e.target.value)
    }
    return(<>
    <div className="colourp">
        <h1>sujit swain</h1>
        <div className="colordis" style={{backgroundColor:color}}>
            <p>selected {color}</p>

            
            </div>
            select colour:
            <input type="color" value={color} onChange={hendleColor} />
            </div></>)

}
export default Color