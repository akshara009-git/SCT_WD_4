import { useContext } from "react";

import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

import { TaskContext } from "../context/TaskContext";

import TaskCard from "./TaskCard";

const TaskList = () => {

  const { tasks, setTasks } =
    useContext(TaskContext);

  const handleDragEnd = (result) => {

    if (!result.destination) return;

    const items = Array.from(tasks);

    const [reorderedItem] =
      items.splice(result.source.index,1);

    items.splice(
      result.destination.index,
      0,
      reorderedItem
    );

    setTasks(items);
  };

  return (
    <div className="px-6 pb-6">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-6 opacity-70">

        <h2 className="text-2xl font-semibold">
          Tasks
        </h2>

        <p className="text-lg">
          Drag & Arrange
        </p>

      </div>

      <DragDropContext
        onDragEnd={handleDragEnd}
      >

        <Droppable droppableId="tasks">

          {(provided)=>(
            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              className="flex flex-col gap-4 max-h-[400px] overflow-y-auto"
            >

              {tasks.length > 0 ? (

                tasks.map((task,index)=>(

                  <Draggable
                    key={task.id.toString()}
                    draggableId={task.id.toString()}
                    index={index}
                  >

                    {(provided)=>(
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >

                        <TaskCard task={task} />

                      </div>
                    )}

                  </Draggable>

                ))

              ) : (

                <div className="text-center py-16">

                  <div className="text-7xl mb-4">
                    ✨
                  </div>

                  <h2 className="text-5xl font-bold mb-3">
                    No Tasks Yet
                  </h2>

                  <p className="opacity-70 text-xl">
                    Add tasks and stay productive
                  </p>

                </div>

              )}

              {provided.placeholder}

            </div>
          )}

        </Droppable>

      </DragDropContext>

    </div>
  );
};

export default TaskList;