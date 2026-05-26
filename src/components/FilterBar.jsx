import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const FilterBar = () => {

  const { filter, setFilter } = useContext(TaskContext);

  return (
    <div className="flex gap-4 mt-6">

      <button
        onClick={() => setFilter("all")}
        className={`px-5 py-2 rounded-xl glass ${
          filter === "all" && "bg-pink-500"
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("completed")}
        className={`px-5 py-2 rounded-xl glass ${
          filter === "completed" && "bg-green-500"
        }`}
      >
        Completed
      </button>

      <button
        onClick={() => setFilter("pending")}
        className={`px-5 py-2 rounded-xl glass ${
          filter === "pending" && "bg-yellow-500"
        }`}
      >
        Pending
      </button>

    </div>
  );
};

export default FilterBar;