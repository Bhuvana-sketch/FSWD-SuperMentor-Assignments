import React from "react";
import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";

function Tasks({ tasks, addTask, deleteTask, toggleTask, editTask }) {
  return (
    <div className="page">
      <h1>📋 Task Manager</h1>

      <TaskInput addTask={addTask} />
     <TaskList
  tasks={tasks}
  deleteTask={deleteTask}
  toggleTask={toggleTask}
  editTask={editTask}
/>
    </div>
  );
}

export default Tasks;