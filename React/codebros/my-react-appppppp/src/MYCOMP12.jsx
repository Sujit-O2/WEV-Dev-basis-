import { use, useState } from "react"

function Mycomp12(){
    const[car,setcar]=useState([])
    const[caryear,setYear]=useState(new Date().getFullYear())
    const[carmake,setmake]=useState("")
    const[carModel,setModel]=useState("")
    function hendelNewCar(){
        const a={year:caryear,make:carmake,model:carModel}
        setcar(c=>[...c,a])
        setYear(new Date().getFullYear())
        setModel("")
        setmake("")

        
    }
    function hendeldeletcar(index){
        setcar(c=>car.filter((_,i)=>i!==index))


    }
    function hendelyear(event){
        setYear(event.target.value)

    }
    function hendelmakechange(event){
        setmake(event.target.value)

    }
    function hendelmodel(event){
        setModel(event.target.value)

    }
    
    return<>
    
    <div className="">
        <h1>CarS and there details</h1>
        <ul>
            {car.map((ca,ind)=>
                <li key={ind} onClick={()=>{hendeldeletcar(ind)}}>{ca.year} {ca.model}  {ca.make}</li>
            )}

        </ul>
        <input type="text" id ="make"onChange={hendelmakechange}/> <br />
        <input type="text" id ="yr" value={caryear} onChange={hendelyear}/> <br />
        <input type="text" id ="mol" onChange={hendelmodel}/> <br />
        <br />
        <button onClick={hendelNewCar}>ADD CAR</button>
        <br />

        </div></>

}
export default Mycomp12