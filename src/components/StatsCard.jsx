import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const StatsCard = () => {

  const { tasks } = useContext(TaskContext);

  const completed =
    tasks.filter((task) => task.completed).length;

  const pending =
    tasks.filter((task) => !task.completed).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">

      <div className="glass rounded-2xl p-5 text-center">

        <h2 className="text-4xl font-bold">
          {tasks.length}
        </h2>

        <p className="opacity-70 mt-2">
          Total Tasks
        </p>

      </div>

      <div className="glass rounded-2xl p-5 text-center">

        <h2 className="text-4xl font-bold text-green-400">
          {completed}
        </h2>

        <p className="opacity-70 mt-2">
          Completed
        </p>

      </div>

      <div className="glass rounded-2xl p-5 text-center">

        <h2 className="text-4xl font-bold text-yellow-400">
          {pending}
        </h2>

        <p className="opacity-70 mt-2">
          Pending
        </p>

      </div>

    </div>
  );
};

export default StatsCard;