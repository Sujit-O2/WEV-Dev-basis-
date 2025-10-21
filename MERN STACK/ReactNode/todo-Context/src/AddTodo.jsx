import { useContext, useState } from "react";
import { Todocontext } from "./todocontext";

const AddTodo = () => {
  const {addTitle}=useContext(Todocontext)
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() !== "") {
      addTitle(title);
      setTitle("");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="card">
          <div className="card-header">
            <label htmlFor="task">Task</label>
          </div>
          <div className="card-body">
            <input
              type="text"
              placeholder="Task Name"
              className="form-control"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="card-footer">
            <button type="submit" className="btn btn-dark mt-4">
              Add Task
            </button>
          </div>
        </div>
      </form>
    </>
  );
};

export default AddTodo;
