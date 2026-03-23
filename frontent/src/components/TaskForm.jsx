import React, { useState } from "react";

function TaskForm() {
  const [title, setTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

fetch("http://127.0.0.1:8000/api/tasks", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Accept": "application/json"
  },
  body: JSON.stringify({
    title: title,
    assigned_to: assignedTo ? Number(assignedTo) : null
  }),
})
.then(res => res.json())
.then(data => {
  console.log("Saved:", data);
  setTitle("");
  setAssignedTo("");
});
  };

  return (
    <div>
      <h2>Create Task</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          placeholder="Assign User ID"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
        />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default TaskForm;