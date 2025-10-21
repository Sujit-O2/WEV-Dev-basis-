import { useState } from "react";

function Mycomp1(){
    const[car,setCar]=useState({name:"Mastang",
                                year:2024,
                                make:"ford"})
    
        function fname(e){
            setCar(c=>({...c,name:e.target.value}))

        }
        function fmark(e){
            setCar(c=>({...c,make:e.target.value}))

        }
        function fyear(e){
            setCar(c=>({...c,year:e.target.value}))
        }


    return<div>
        <p>youy fev car is {car.name} {car.make} {car.year}</p>
        <input type="text" onChange={fname} value={car.name} /><br />
        <input type="number"onChange={fyear} value={car.year} /> <br />
        <input type="text"onChange={fmark} value={car.make} />
    </div>
}
export default Mycomp1;