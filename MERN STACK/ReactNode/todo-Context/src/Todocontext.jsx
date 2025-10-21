import { createContext, useState } from "react";

export const Todocontext=createContext();
export const Todoprovider=({children})=>{
    
    const [task,setTask]=useState([]);
  

    const addTitle=(title)=>{
      if(title.trim()!=''){
        setTask([...task,{tasks:title}])
      }


    };
    const delbtn = (index) => {

        // alert("Button Clicked" + index)
        setTask( task.filter( (_,i) => i !== index ) )
      }
  
    
return<>
 <Todocontext.Provider value={{task,addTitle,delbtn}}>

{children}

 </Todocontext.Provider>

</>
}