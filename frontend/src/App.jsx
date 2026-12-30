import React from "react";
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  const getTasks = async () => {
    try {
      setError("");
      const response = await axios.get(`${API_URL}/tasks`);
      setTasks(response.data.tasks);
    } catch (err) {
      setError(err.response?.data?.error || "Could not load tasks. Check that the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  const addTask = async (event) => {
    event.preventDefault();
    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      const response = await axios.post(`${API_URL}/tasks`, {
        title: title.trim(),
        description: description.trim()
      });
      setTasks((currentTasks) => [response.data.task, ...currentTasks]);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err.response?.data?.error || "Task could not be added.");
    } finally {
      setSaving(false);
    }
  };

  const changeStatus = async (task) => {
    try {
      setError("");
      const response = await axios.patch(`${API_URL}/tasks/${task.id}`, {
        completed: !task.completed
      });
      setTasks((currentTasks) => currentTasks.map((item) => item.id === task.id ? response.data.task : item));
    } catch (err) {
      setError(err.response?.data?.error || "Could not update task status.");
    }
  };

  const deleteTask = async (id) => {
    try {
      setError("");
      await axios.delete(`${API_URL}/tasks/${id}`);
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
      if (editingId === id) setEditingId(null);
    } catch (err) {
      setError(err.response?.data?.error || "Could not delete task.");
    }
  };

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
  };

  const saveEdit = async (id) => {
    if (!editTitle.trim()) {
      setError("Task title cannot be empty.");
      return;
    }
    try {
      setError("");
      const response = await axios.patch(`${API_URL}/tasks/${id}`, {
        title: editTitle.trim(),
        description: editDescription.trim()
      });
      setTasks((currentTasks) => currentTasks.map((task) => task.id === id ? response.data.task : task));
      setEditingId(null);
    } catch (err) {
      setError(err.response?.data?.error || "Could not save task changes.");
    }
  };

  const visibleTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch = `${task.title} ${task.description}`.toLowerCase().includes(search.toLowerCase());
      const matchesFilter = filter === "all" || (filter === "completed" ? task.completed : !task.completed);
      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand"><span className="brand-mark">✓</span><span>Task List</span></div>
        <span className="top-note">A little progress every day</span>
      </header>

      <section className="intro">
        <p className="eyebrow">YOUR DAILY WORKSPACE</p>
        <h1>Make room for <span>what matters.</span></h1>
        <p className="intro-text">Keep your tasks in one place and take them one step at a time.</p>
      </section>

      <section className="summary">
        <div><strong>{tasks.length}</strong><span>Total tasks</span></div>
        <div><strong>{completedCount}</strong><span>Completed</span></div>
        <div><strong>{tasks.length - completedCount}</strong><span>Remaining</span></div>
      </section>

      <section className="content">
        <div className="panel add-panel">
          <div className="section-heading"><div><p className="eyebrow">GET STARTED</p><h2>Add a task</h2></div><span className="plus-icon">＋</span></div>
          <form onSubmit={addTask}>
            <label htmlFor="task-title">Task title</label>
            <input id="task-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="What do you need to do?" maxLength="120" />
            <label htmlFor="task-description">Description <span>(optional)</span></label>
            <textarea id="task-description" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Add a few details..." rows="3" maxLength="500" />
            <button className="primary-button" type="submit" disabled={saving}>{saving ? "Adding..." : "Add task"}</button>
          </form>
        </div>

        <div className="panel list-panel">
          <div className="section-heading"><div><p className="eyebrow">YOUR LIST</p><h2>Tasks</h2></div><span className="task-count">{visibleTasks.length} shown</span></div>
          <div className="tools">
            <input aria-label="Search tasks" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search tasks..." />
            <select aria-label="Filter tasks" value={filter} onChange={(event) => setFilter(event.target.value)}>
              <option value="all">All tasks</option><option value="pending">Pending</option><option value="completed">Completed</option>
            </select>
          </div>

          {error && <p className="message error-message">{error}</p>}
          {loading ? <p className="empty-state">Loading tasks...</p> : visibleTasks.length === 0 ? (
            <div className="empty-state"><span>☷</span><strong>{tasks.length === 0 ? "Your list is empty" : "No matching tasks"}</strong><p>{tasks.length === 0 ? "Add your first task to get started." : "Try another search or filter."}</p></div>
          ) : (
            <div className="task-list">
              {visibleTasks.map((task) => (
                <article className={`task-item ${task.completed ? "is-complete" : ""}`} key={task.id}>
                  {editingId === task.id ? (
                    <div className="edit-form">
                      <input value={editTitle} onChange={(event) => setEditTitle(event.target.value)} aria-label="Edit task title" />
                      <textarea value={editDescription} onChange={(event) => setEditDescription(event.target.value)} aria-label="Edit task description" rows="2" />
                      <div className="task-actions"><button className="small-button save-button" onClick={() => saveEdit(task.id)}>Save</button><button className="small-button" onClick={() => setEditingId(null)}>Cancel</button></div>
                    </div>
                  ) : (
                    <>
                      <button className={`check-button ${task.completed ? "checked" : ""}`} onClick={() => changeStatus(task)} aria-label={task.completed ? "Mark as pending" : "Mark as completed"}>{task.completed ? "✓" : ""}</button>
                      <div className="task-info"><h3>{task.title}</h3>{task.description && <p>{task.description}</p>}<span className="status-text">{task.completed ? "Completed" : "In progress"}</span></div>
                      <div className="task-actions"><button className="small-button" onClick={() => startEditing(task)}>Edit</button><button className="small-button delete-button" onClick={() => deleteTask(task.id)}>Delete</button></div>
                    </>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <footer>Small steps add up. Keep going.</footer>
    </main>
  );
}

export default App;
