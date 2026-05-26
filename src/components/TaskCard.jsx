import { useContext, useState } from "react";

import {
  FaTrash,
  FaEdit,
  FaCheck,
} from "react-icons/fa";

import { TaskContext } from "../context/TaskContext";

const TaskCard = ({ task }) => {

  const {
    deleteTask,
    toggleComplete,
    editTask,
  } = useContext(TaskContext);

  const [editing,setEditing] =
    useState(false);

  const [editedTitle,setEditedTitle] =
    useState(task.title);

  const handleEdit = () => {

    editTask({
      ...task,
      title:editedTitle,
    });

    setEditing(false);
  };

  return (
    <div
      className={`task-row rounded-2xl p-5 ${
        task.completed
          ? "opacity-70"
          : ""
      }`}
    >

      <div className="grid grid-cols-12 gap-4 items-center">

        {/* CHECK */}

        <div className="col-span-1">

          <button
            onClick={()=>
              toggleComplete(task.id)
            }
            className={`w-7 h-7 rounded-full border-2 flex items-center justify-center ${
              task.completed
                ? "bg-green-500 border-green-500"
                : "border-white/40"
            }`}
          >
            {task.completed && (
              <FaCheck className="text-sm text-white" />
            )}
          </button>

        </div>

        {/* TITLE */}

        <div className="col-span-6">

          {editing ? (

            <input
              value={editedTitle}
              onChange={(e)=>
                setEditedTitle(
                  e.target.value
                )
              }
              className="smooth-input w-full p-3 rounded-xl outline-none text-black dark:text-white"
            />

          ) : (

            <h2
              className={`font-semibold text-lg ${
                task.completed
                  ? "line-through opacity-60"
                  : ""
              }`}
            >
              {task.title}
            </h2>

          )}

        </div>

        {/* DATE */}

        <div className="col-span-3 text-sm opacity-70">

          {task.date
            ? new Date(
                task.date
              ).toLocaleString()
            : "No Date"}

        </div>

        {/* ACTIONS */}

        <div className="col-span-2 flex gap-2 justify-end">

          <button
            onClick={()=>
              editing
                ? handleEdit()
                : setEditing(true)
            }
            className="bg-blue-500 p-3 rounded-xl hover:scale-105 transition-all"
          >
            <FaEdit />
          </button>

          <button
            onClick={()=>
              deleteTask(task.id)
            }
            className="bg-red-500 p-3 rounded-xl hover:scale-105 transition-all"
          >
            <FaTrash />
          </button>

        </div>

      </div>

    </div>
  );
};

export default TaskCard;