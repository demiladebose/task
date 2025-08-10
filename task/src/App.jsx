import React, { useState } from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all, done, not

  const addTask = (description) => {
    const newTask = {
      id: Date.now(),
      description,
      isDone: false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleDone = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, isDone: !task.isDone } : task
      )
    );
  };

  const editTask = (id, newDesc) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, description: newDesc } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "not") return !task.isDone;
    return true;
  });

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Todo App</h1>

      {/* Filter */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setFilter("all")}
          className={`px-3 py-1 rounded ${
            filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          All
        </button>
        <button
          onClick={() => setFilter("done")}
          className={`px-3 py-1 rounded ${
            filter === "done" ? "bg-green-500 text-white" : "bg-gray-200"
          }`}
        >
          Done
        </button>
        <button
          onClick={() => setFilter("not")}
          className={`px-3 py-1 rounded ${
            filter === "not" ? "bg-red-500 text-white" : "bg-gray-200"
          }`}
        >
          Not Done
        </button>
      </div>

      <AddTask addTask={addTask} />
      <ListTask
        tasks={filteredTasks}
        toggleDone={toggleDone}
        editTask={editTask}
      />
    </div>
  );
}

export default App;
