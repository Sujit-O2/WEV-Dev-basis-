import { useState } from "react";

function DArray(){
    const[food,setfood]=useState(["jagab"])
    function aDDFOOD(){
        const fname=document.getElementById("foodI").value;
        document.getElementById("foodI").value="";
        setfood([...food,fname])

        
    }
    function remfood(inx){
        setfood(food.filter((_,i)=>i!=inx

        ))

    }
    return <div className="">
        <ul>
            {food.map((foo,inx)=> <li key={inx} onClick={()=>{remfood(inx)}}>
                
                {foo}</li>)}
        </ul>
        <input type="text" id="foodI" placeholder="Enter food Name" />
        <button onClick={aDDFOOD}>addd</button>
    </div>
}
export default DArray
