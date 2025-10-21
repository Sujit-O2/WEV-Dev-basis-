import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const Todocontext=createContext();
export const Todoprovider=({children})=>{
    
    const [task,setTask]=useState([]);
    const [loding,setloding]=useState(true);

  useEffect(()=>{
    axios.get("https://jsonplaceholder.typicode.com/todos?_limit=2")
    .then((res)=>{
      console.log(res)
    const fatched=res.data.map((item)=>(
      {tasks:item.title }
    ))

    setTask(fatched);
    setloding(false)
    
  })
    .catch((err)=>{
      console.log("error",err)
    })
  },[]);

    const addTitle=(title)=>{
      if(title.trim()!=''){
        setTask([{tasks:title},...task])
      }


    };
    const delbtn = (index) => {

        // alert("Button Clicked" + index)
        setTask( task.filter( (_,i) => i !== index ) )
      }
  
    
return<>
 <Todocontext.Provider value={{task,addTitle,delbtn, loding}}>

{children}

 </Todocontext.Provider>

</>
}