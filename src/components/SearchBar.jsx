import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

const SearchBar = () => {

  const { search, setSearch } =
    useContext(TaskContext);

  return (
    <input
      type="text"
      placeholder="Search tasks..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
      className="glass w-full p-4 rounded-2xl outline-none text-black dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-300"
    />
  );
};

export default SearchBar;