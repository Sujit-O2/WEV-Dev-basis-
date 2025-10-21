import { useState } from "react"

function Mycomp(){
    const[name,setName]=useState()
    const[pay,usepay]=useState("")
    const [shiping,useShip]=useState("Delivery")

   const hendelChenge=(e)=>{
    setName(e.target.value)
 
   }
      const hendelPay=(e)=>{
        usepay(e.target.value)


    }
    const hendelShip=(e)=>{
        useShip(e.target.value)


    }
    return<>
    <input type="text" value={name} onChange={hendelChenge} />
    <p>hii: {name}</p>
    <select value={pay} onChange={hendelPay}>

   <option value={""}>Select</option>
   <option value={"UPI"}>UPI</option>
   <option value={"VISA"}>VISA</option>
   <option value={"COD"}>COD</option>

    </select>

    <p>hii: {pay}</p>
    <label>
    <input type="radio" value={"PickUp"} 
    checked={shiping==="PickUp"}
    onChange={hendelShip}/>
    Pickup
    </label>
     <label>
    <input type="radio" value={"Delivery"}
    checked={shiping==="Delivery"}
    onChange={hendelShip}/>
    Delivery
    </label>
    <p>shiping: {shiping}</p>
    

    
    </>

}
export default Mycomp