import { useContext } from "react";

import { TaskContext } from "../context/TaskContext";

const ProgressBar = () => {

  const { tasks } = useContext(TaskContext);

  const completed =
    tasks.filter(
      (task) => task.completed
    ).length;

  const progress =
    tasks.length === 0
      ? 0
      : (completed / tasks.length) * 100;

  return (
    <div className="glass rounded-3xl p-5">

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-xl font-semibold">
          Progress
        </h2>

        <span className="text-2xl font-bold">
          {Math.round(progress)}%
        </span>

      </div>

      <div className="w-full h-5 bg-white/10 rounded-full overflow-hidden">

        <div
          style={{
            width: `${progress}%`,
          }}
          className="h-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 transition-all duration-500"
        />

      </div>

    </div>
  );
};

export default ProgressBar;