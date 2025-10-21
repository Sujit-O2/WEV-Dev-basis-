import { useState } from "react";
import AddTodo from "./AddTodo";
import ListTodo from "./ListTodo";

function App() {

    const[count, setCount] = useState(0);
    const [task,setTask]=useState([]);
  

    const addTitle=(title)=>{
      if(title.trim()!=''){
        setTask([...task,{task:title}])
      }
    }


    const delbtn = (index) => {

      // alert("Button Clicked" + index)
      setTask( task.filter( (_,i) => i !== index ) )
    }

    
  return (
    <>
     

      <h1>React Hook</h1>
      <ul>
        <li>useState - State Manege</li>
        <li>useEffect - only new change Render (API)</li>
        <li>useContext - Store - Provider</li>
        <li>useRef - Reffercen Store</li>
        <li>useReducer - State & Action</li>
      </ul>


      <div className="container">
        <div className="row"> <h2>Count : {count} </h2>
        <button className="btn btn-success" onClick={() => setCount(count+1)}>Count Add</button>
     </div>
       </div>

    <div className="container-fluid">
      <div className="row">
        <div className="col-md-3"></div>
        <div className="col-md-6">
         <AddTodo addTitle={addTitle}/>
         <ListTodo task={task} deletBtn={delbtn}/>
        </div>
      </div>
    </div>



    </>
  )
}

export default App;

