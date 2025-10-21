import { useContext } from "react";
import { Todocontext } from "./Todocontext";

const ListTodo = () => {
  const{ todo,dispature }=useContext(Todocontext)
  return (
    <>
      <ul className="list-group mt-3">
        {todo.map((tasklist, index) => (
          <li key={index} className="list-group-item">
            {tasklist.tasks}
            <button key={index} onClick={()=>dispature({type:"DELETE",payload:index})} className="btn btn-danger" style={{float:"right"}}>del</button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ListTodo;
