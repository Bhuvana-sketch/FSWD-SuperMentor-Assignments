import React, { useState } from "react";
import { FaTrash, FaEdit, FaCheck } from "react-icons/fa";

function TaskItem({ task, deleteTask, toggleTask, editTask }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleEdit = () => {
  editTask(task.id, newText);
  setIsEditing(false);
};
  return (
    <div className="task-item">
  {isEditing ? (
    <>
      <input
        value={newText}
        onChange={(e) => setNewText(e.target.value)}
      />
      <button onClick={handleEdit}>Save</button>
    </>
  ) : (
    <>
      <span
        className={task.completed ? "completed" : ""}
        onClick={() => toggleTask(task.id)}
      >
        {task.text}
      </span>

      <div className="actions">   {/* ✅ IMPORTANT */}
        <button onClick={() => setIsEditing(true)}>
          <FaEdit />
        </button>

        <button onClick={() => deleteTask(task.id)}>
          <FaTrash />
        </button>
      </div>
    </>
  )}
</div>
  );
}

export default TaskItem;