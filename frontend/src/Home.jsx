import React from "react";
import axios from "axios";
import { useState, useEffect, useContext } from "react";

const Task = () => {
  const [task, setTask] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:3002/api";
  function handleChange(e) {
    setNewTask(e.target.value);
  }

  const fetchTask = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL); //`${}` this helps to embed variable inside string like API_URL+ "/api"
      setTask(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async () => {
    try {
      const res = await axios.post(`${API_URL}`, { task: newTask }); //plain object
      setTask((t) => [...t, res.data]);
      setNewTask("");
    } catch (err) {
      console.log(err.message);
    }
  };
  const handleEdit = (task) => {
    setNewTask(task.task); // fill input
    setEditId(task._id); // mark editing
  };
  const handleUpdate = () => {
    if (!newTask.trim()) return;
    updateTask(editId, { task: newTask });
  };

  const updateTask = async (id, updateTask) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`, updateTask);
      setTask((t) => t.map((task) => (task._id == id ? res.data : task)));

      setNewTask("");
      setEditId(null);
    } catch (err) {
      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchTask();
  }, []);

  const deleteTask = async (id) => {
    try {
      const res = await axios.delete(`${API_URL}/${id}`);
      setTask((t) => t.filter((task) => task._id !== id));
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h1 className="text-4xl font-bold text-center text-indigo-600 mb-8">
            📋 Task Planner
          </h1>
          <div className="flex gap-2">
            <input
              value={newTask}
              placeholder="Enter a new task..."
              onChange={handleChange}
              onKeyPress={(e) => e.key === "Enter" && (editId ? handleUpdate() : addTask())}
              className="flex-1 px-4 py-3 border-2 border-indigo-300 rounded-lg focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={editId ? handleUpdate : addTask}
              className="bg-blue-600 text-white px-4 rounded"
            >
              {editId ? "Update" : "Add"}
             
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <ul className="divide-y divide-gray-200">
            {task.length === 0 ? (
              <li className="p-8 text-center text-gray-500">
                No tasks yet. Add one to get started!
              </li>
            ) : (
              task.map((t) => (
                <li
                  key={t._id}
                  className="flex items-center justify-between p-4 hover:bg-gray-50 transition"
                >
                  <span className="text-lg text-gray-800">{t.task}</span>
                  <div>
                    <button
                      onClick={() => handleEdit(t)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 mx-2 rounded-lg transition font-semibold"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTask(t._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Task;
