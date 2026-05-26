import { useContext, useState } from "react";

import { TaskContext } from "../context/TaskContext";

import { FaPlus } from "react-icons/fa";

const TaskForm = () => {

  const { addTask } = useContext(TaskContext);

  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!title.trim()) return;

    addTask({
      id: Date.now(),
      title,
      date,
      completed:false,
    });

    setTitle("");
    setDate("");
  };

  return (
    <form onSubmit={handleSubmit}>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

        {/* TASK INPUT */}

        <input
          type="text"
          placeholder="Enter your task..."
          value={title}
          onChange={(e)=>
            setTitle(e.target.value)
          }
          className="smooth-input md:col-span-2 p-4 rounded-2xl text-lg"
        />

        {/* DATE */}

        <input
          type="datetime-local"
          value={date}
          onChange={(e)=>
            setDate(e.target.value)
          }
          className="smooth-input p-4 rounded-2xl text-lg"
        />

        {/* BUTTON */}

        <button
          className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl font-semibold text-xl flex items-center justify-center gap-3 hover:scale-[1.02] transition-all text-white"
        >
          <FaPlus />

          Add
        </button>

      </div>

    </form>
  );
};

export default TaskForm;