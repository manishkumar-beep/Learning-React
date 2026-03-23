import React, { useEffect, useState } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = () => {
    fetch("http://127.0.0.1:8000/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h2>Task List</h2>

      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        tasks.map((task) => (
          <div key={task.id}>
            <p><b>{task.title}</b></p>
            <p>Status: {task.status}</p>
            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default TaskList;