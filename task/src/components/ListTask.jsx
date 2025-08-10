import React from "react";
import Task from "./Task";

const ListTask = ({ tasks, toggleDone, editTask }) => {
  return (
    <div>
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <Task
            key={task.id}
            task={task}
            toggleDone={toggleDone}
            editTask={editTask}
          />
        ))
      ) : (
        <p className="text-gray-500">No tasks available</p>
      )}
    </div>
  );
};

export default ListTask;
