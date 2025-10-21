import React,{use, useState} from "react";
function MyComponent(){
    const [name, SetName]=useState("jagan");
    const [age ,newAge]=useState(0);
    const [empl,setemp]=useState(false)
    const name1="sujit";
    const UpdateName =()=>{
        SetName(name1)
    }
    const updateAge=()=>{
        newAge(age+1);

    }
    const TglEmp=()=>{
        setemp(!empl)
    }
    return<><div className="">
        <p>name:{name}</p>
        <p>age : {age}</p>
        <p>{empl?"yes":"no"}</p>

        <button onClick={UpdateName}>Update</button>
        <button onClick={updateAge}>Age Update</button>
        <button onClick={TglEmp}>EMP!</button>



        
        </div></>

}
export default MyComponent