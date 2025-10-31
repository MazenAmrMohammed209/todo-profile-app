"use client";
import { useState } from "react";

type Task = {
  id: number;
  title: string;
  description: string;
  difficulty: string;
  status: string;
  progress?: number;
};
export default function TasksPage() {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState<Omit<Task, "id">>({
    title: "",
    description: "",
    difficulty: "Medium",
    status: "Pending",
  });

  const handleAddTask = () => {
    if (!newTask.title.trim()) return;
    const nextId = tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1;

    const taskToAdd: Task = {
      ...newTask,
      id: nextId,
    };

    setTasks((prev) => [...prev, taskToAdd]);
    setNewTask({
      title: "",
      description: "",
      difficulty: "Medium",
      status: "Pending",
    });
    setShowModal(false);
  };

  const handleDelete = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleStatusChange = (id: number, newStatus: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: newStatus } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "In Progress":
        return "bg-blue-100 text-blue-800";
      case "Completed":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 p-8 ">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-3xl font-semibold">My Tasks</h1>
      </div>
      <div className="flex gap-3 mb-5">
        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearch(e.target.value)
          }
          className="w-64 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add Task
        </button>
      </div>

      {/* Tasks */}
      {filteredTasks.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">
          No tasks yet. Click “Add Task” to create one.
        </p>
      ) : (
        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 max-w-4xl w-full ">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className="bg-white rounded-lg shadow p-2 border border-gray-200 transition-transform transform hover:scale-105 hover:shadow-lg"
              >
                <h2 className="text-lg font-semibold mb-1">
                  Task #{task.id}: {task.title}
                </h2>
                <p className="text-gray-600 text-sm mb-2 italic">
                  {task.description || "No description provided"}
                </p>
                <p className="text-sm text-gray-500 mb-1">
                  Difficulty: {task.difficulty}
                </p>

                {/* Status */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm text-gray-500">Status:</span>
                  <select
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task.id, e.target.value)
                    }
                    className={`text-sm font-medium rounded-md px-2 py-1 focus:outline-none border ${getStatusColor(
                      task.status
                    )}`}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Done</option>
                  </select>
                </div>

                {/* Progress Bar (slider inside bar) */}
                {task.status === "In Progress" && (
                  <div className="relative mt-2">
                    {/* Container bar */}
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      {/* Filled progress part */}
                      <div
                        className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${task.progress || 0}%` }}
                      ></div>
                    </div>

                    {/* Hidden default slider, overlayed inside the bar */}
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={task.progress || 0}
                      onChange={(e) => {
                        const value = parseInt(e.target.value);
                        setTasks((prev) =>
                          prev.map((t) =>
                            t.id === task.id ? { ...t, progress: value } : t
                          )
                        );
                      }}
                      className="absolute top-0 left-0 w-full h-3 opacity-0 cursor-pointer"
                    />

                    {/* Percentage text above bar */}
                    <span className="absolute -top-5 right-0 text-xs text-gray-600">
                      {task.progress || 0}%
                    </span>
                  </div>
                )}

                <button
                  onClick={() => handleDelete(task.id)}
                  className="bg-red-500 text-white px-3 py-1 w-full rounded-md hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-96">
            <h2 className="text-2xl font-semibold mb-4">Add New Task</h2>

            <input
              type="text"
              placeholder="Task title"
              value={newTask.title}
              onChange={(e) =>
                setNewTask({ ...newTask, title: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <textarea
              placeholder="Task description"
              value={newTask.description}
              onChange={(e) =>
                setNewTask({ ...newTask, description: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
            />

            <select
              value={newTask.difficulty}
              onChange={(e) =>
                setNewTask({ ...newTask, difficulty: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>

            <select
              value={newTask.status}
              onChange={(e) =>
                setNewTask({ ...newTask, status: e.target.value })
              }
              className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={handleAddTask}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
