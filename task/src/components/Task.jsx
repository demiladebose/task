import React, { useState } from "react";

const Task = ({ task, toggleDone, editTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newDesc, setNewDesc] = useState(task.description);

  const handleEdit = () => {
    editTask(task.id, newDesc);
    setIsEditing(false);
  };

  return (
    <div className="flex justify-between items-center border p-2 rounded mb-2">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => toggleDone(task.id)}
        />
        {isEditing ? (
          <input
            type="text"
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            className="border rounded p-1"
          />
        ) : (
          <span className={task.isDone ? "line-through text-gray-500" : ""}>
            {task.description}
          </span>
        )}
      </div>
      <div className="flex gap-2">
        {isEditing ? (
          <button
            onClick={handleEdit}
            className="bg-green-500 text-white px-2 rounded"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-yellow-500 text-white px-2 rounded"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default Task;
