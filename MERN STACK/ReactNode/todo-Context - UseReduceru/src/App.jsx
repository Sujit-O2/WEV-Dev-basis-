import { useState } from "react";
import AddTodo from "./AddTodo";
import ListTodo from "./ListTodo";
import { Todoprovider } from "./Todocontext";


function App() {


  return (
    <>
     <Todoprovider>

   
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-3"></div>
        <div className="col-md-6">
         <AddTodo/>
         <ListTodo />
        </div>
      </div>
    </div>



    </Todoprovider>


    </>
  )
}

export default App;

