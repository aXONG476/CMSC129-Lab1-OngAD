function TaskItem({ task, onDelete, onEdit, onToggle }) {
    return (
        <div style={taskRowStyle}>
            <div style={leftSectionStyle}>
                <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task)}
                    style={checkboxStyle}
                />

                <span
                    style={{
                        ...taskTextStyle,
                        textDecoration: task.completed
                            ? "line-through"
                            : "none",
                        color: task.completed
                            ? "#94a3b8"
                            : "#0f172a",
                    }}
                >
                    {task.title}
                </span>
            </div>

            <div style={actionsStyle}>
                <button
                    style={editButtonStyle}
                    onClick={() => onEdit(task)}
                >
                    Edit
                </button>
                <button
                    style={deleteButtonStyle}
                    onClick={() => onDelete(task._id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
}

/* ========== STYLES ========== */

const taskRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "14px 16px",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    background: "white",
};

const leftSectionStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
};

const checkboxStyle = {
    width: "18px",
    height: "18px",
    cursor: "pointer",
};

const taskTextStyle = {
    fontSize: "15px",
};

const actionsStyle = {
    display: "flex",
    gap: "8px",
};

const editButtonStyle = {
    background: "#e2e8f0",
    border: "none",
    padding: "6px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
};

const deleteButtonStyle = {
    background: "#fee2e2",
    border: "none",
    padding: "6px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "13px",
    color: "#dc2626",
};

export default TaskItem;