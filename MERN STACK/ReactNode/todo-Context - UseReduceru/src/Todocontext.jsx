import { createContext, useReducer, useState } from "react";

export const Todocontext=createContext();
const initialState=[];
const todoReducer=(state,action)=>{
  switch(action.type){
    case "ADD":
        return[{tasks:action.payload},...state]
        break;
    case "DELETE":
      return state.filter((_,ind)=>(ind!=action.payload))

      break;
    default:
      console.log("sujit swain");
  }

}
export const Todoprovider=({children})=>{
  const[todo,dispature]=useReducer(todoReducer,initialState)
  

return<>
<Todocontext.Provider value={{todo,dispature}}>

{children}

</Todocontext.Provider>

</>
}