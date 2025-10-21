import { useContext } from "react";
import { Todocontext } from "./todocontext";

const ListTodo = () => {
  const{ task,delbtn }=useContext(Todocontext)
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
