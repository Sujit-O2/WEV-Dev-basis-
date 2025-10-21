const ListTodo = ({ task,deletBtn }) => {
  return (
    <>
      <ul className="list-group mt-3">
        {task.map((tasklist, index) => (
          <li key={index} className="list-group-item">
            {tasklist.task}  <button key={index} onClick={()=>deletBtn(index)} className="btn btn-danger" style={{float:"right"}}>del</button>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ListTodo;
