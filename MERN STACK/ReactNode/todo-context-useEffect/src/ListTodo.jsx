import { useContext } from "react";
import { Todocontext } from "./Todocontext";

const ListTodo = () => {
  const{ task,delbtn,loding }=useContext(Todocontext)
  if(loding==true){
    return <><div className="text-center text-success"><h1>Loading ....</h1></div></>
  }
  if(task.length==0){
   return <><div className="text-center"><h1>Empty</h1></div></>
  }
  return (
    <>
      <ul className="list-group mt-3">
        {task.map((tasklist, index) => (
          <li key={index} className="list-group-item">
            {tasklist.tasks}  <button key={index} onClick={()=>delbtn(index)} className="btn btn-danger" style={{float:"right"}}>del</button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ListTodo;
