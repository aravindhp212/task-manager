import { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);

  // =========================
  // READ
  // =========================
  const fetchTasks = async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // =========================
  // CREATE
  // =========================
  const addTask = async () => {
    if (!title.trim()) return;

    await supabase.from("tasks").insert([{ title }]);
    setTitle("");
    fetchTasks();
  };

  // =========================
  // UPDATE
  // =========================
  const updateTask = async (id) => {
    await supabase.from("tasks").update({ title }).eq("id", id);

    setEditingId(null);
    setTitle("");
    fetchTasks();
  };

  // =========================
  // DELETE
  // =========================
  const deleteTask = async (id) => {
    await supabase.from("tasks").delete().eq("id", id);
    fetchTasks();
  };

  // =========================
  // TOGGLE
  // =========================
  const toggleComplete = async (task) => {
    await supabase
      .from("tasks")
      .update({ completed: !task.completed })
      .eq("id", task.id);

    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      {/* Header */}
      <div className="max-w-4xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          📋 Task Manager Dashboard
        </h1>
        <p className="text-gray-500 text-sm">
          Supabase + React + Tailwind v4 CRUD
        </p>
      </div>

      {/* Main Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6">

        {/* Input Section */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter task name..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {editingId ? (
            <button
              onClick={() => updateTask(editingId)}
              className="bg-yellow-500 text-white px-5 py-2 rounded-lg hover:bg-yellow-600"
            >
              Update
            </button>
          ) : (
            <button
              onClick={addTask}
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
            >
              Add
            </button>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">

            <thead>
              <tr className="bg-gray-50 text-left text-sm text-gray-600">
                <th className="p-3">Task</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {tasks.map((task) => (
                <tr
                  key={task.id}
                  className="border-t hover:bg-gray-50 transition"
                >
                  {/* Title */}
                  <td
                    onClick={() => toggleComplete(task)}
                    className={`p-3 cursor-pointer ${
                      task.completed ? "line-through text-gray-400" : ""
                    }`}
                  >
                    {task.title}
                  </td>

                  {/* Status */}
                  <td className="p-3">
                    <span
                      className={`text-xs px-3 py-1 rounded-full ${
                        task.completed
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {task.completed ? "Completed" : "Pending"}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-3 text-right space-x-2">
                    <button
                      onClick={() => {
                        setEditingId(task.id);
                        setTitle(task.title);
                      }}
                      className="text-sm bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {tasks.length === 0 && (
          <p className="text-center text-gray-400 mt-6">No tasks available</p>
        )}
      </div>
    </div>
  );
}