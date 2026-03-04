import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../services/api";
import TaskModal from "../components/TaskModal";

function HoverActionButton({ children, onClick }) {
    const [isHovered, setIsHovered] = useState(false);

    const currentStyle = {
        ...baseIconButtonStyle,
        backgroundColor: isHovered ? "#f1f5f9" : "transparent",
        borderColor: isHovered ? "#e2e8f0" : "transparent",
        color: isHovered ? "#1e293b" : "#64748b",
    };
    return (
        <button
            style={currentStyle}
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}
        </button>
    );
}

function Home() {
    const [tasks, setTasks] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editTask, setEditTask] = useState(null);
    const [filter, setFilter] = useState("all");

    const fetchTasks = async () => {
        const res = await getTasks();
        setTasks(res.data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleSave = async (data) => {
        if (editTask) {
            await updateTask(editTask._id, data);
        } else {
            await createTask(data);
        }
        setShowModal(false);
        setEditTask(null);
        fetchTasks();
    };

    const handleEditClick = (task) => {
        setEditTask(task);
        setShowModal(true);
    };

    const handleDeleteTask = async (id) => {
        if (window.confirm("Are you sure you want to delete this task?")) {
            await deleteTask(id);
            fetchTasks();
        }
    };

    const handleToggleComplete = async (task) => {
        await updateTask(task._id, { completed: !task.completed });
        fetchTasks();
    };

    const handleClearCompleted = async () => {
        const completedTasks = tasks.filter(t => t.completed);
        for (const task of completedTasks) {
            await deleteTask(task._id);
        }
        fetchTasks();
    };

    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    const activeCount = tasks.filter(t => !t.completed).length;
    const completedCount = tasks.filter(t => t.completed).length;

    return (
        <div style={pageWrapperStyle}>
            <div style={cardStyle}>
                {/* Header Section */}
                <div style={headerStyle}>
                    <div style={headerLeftStyle}>
                        <h1 style={pageTitleStyle}>Tasks</h1>
                    </div>
                    <div style={countContainerStyle}>
                        <div style={statusBadgeStyle}>
                            <span style={{ color: "#94a3b8", fontSize: "18px" }}>○</span> {activeCount}
                        </div>
                        <div style={statusBadgeStyle}>
                            <span style={{ color: "#64748b", fontSize: "16px" }}>✓</span> {completedCount}
                        </div>
                    </div>
                </div>

                {/* Add Task Button */}
                <button style={addTaskButtonStyle} onClick={() => setShowModal(true)}>
                    <span style={{ fontSize: "20px", fontWeight: "300" }}>+</span>
                    Add New Task
                </button>

                {/* Filter Controls */}
                <div style={filterSectionStyle}>
                    <div style={filterButtonGroupStyle}>
                        <button style={filterButtonStyle(filter === "all")} onClick={() => setFilter("all")}>All</button>
                        <button style={filterButtonStyle(filter === "active")} onClick={() => setFilter("active")}>Active</button>
                        <button style={filterButtonStyle(filter === "completed")} onClick={() => setFilter("completed")}>Completed</button>
                    </div>
                    <button style={clearButtonStyle} onClick={handleClearCompleted}>Clear completed</button>
                </div>

                {/* Task List */}
                <div style={taskListStyle}>
                    {filteredTasks.map((task) => (
                        <div key={task._id} style={taskItemWrapperStyle}>
                            <div style={{ display: "flex", alignItems: "center", flex: 1 }}>
                                <div
                                    style={checkboxStyle(task.completed)}
                                    onClick={() => handleToggleComplete(task)}
                                >
                                    {task.completed && "✓"}
                                </div>
                                <span style={taskTextStyle(task.completed)}>{task.title}</span>
                            </div>

                            {/* Replaced standard buttons with the new HoverActionButton */}
                            <div style={actionGroupStyle}>
                                <HoverActionButton onClick={() => handleEditClick(task)}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                                </HoverActionButton>
                                <HoverActionButton onClick={() => handleDeleteTask(task._id)}>
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                                </HoverActionButton>
                            </div>
                        </div>
                    ))}

                    {filteredTasks.length === 0 && (
                        <div style={emptyStateStyle}>No tasks found.</div>
                    )}
                </div>
            </div>

            {showModal && (
                <TaskModal
                    existingTask={editTask}
                    onSave={handleSave}
                    onClose={() => { setShowModal(false); setEditTask(null); }}
                />
            )}
        </div>
    );
}

/* ================= STYLES ================= */


const baseIconButtonStyle = {
    background: "none",
    border: "1px solid transparent",
    color: "#64748b",
    cursor: "pointer",
    padding: "8px",
    borderRadius: "8px",
    display: "flex",
    alignItems: "center",
    transition: "background-color 0.2s, border-color 0.2s, color 0.2s",
};



const pageWrapperStyle = {
    marginLeft: "280px",
    padding: "48px",
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
};

const cardStyle = {
    backgroundColor: "white",
    borderRadius: "16px",
    border: "1px solid #e2e8f0",
    padding: "32px",
    width: "100%",
    maxWidth: "1000px",
};

const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "32px",
};

const headerLeftStyle = {
    display: "flex",
    alignItems: "center",
};

const pageTitleStyle = {
    fontSize: "28px",
    fontWeight: "600",
    color: "#1e293b",
    margin: 0,
};

const countContainerStyle = {
    display: "flex",
    gap: "12px",
};

const statusBadgeStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "16px",
    color: "#64748b",
};

const addTaskButtonStyle = {
    backgroundColor: "#0f172a",
    color: "white",
    border: "none",
    padding: "16px 20px",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: "500",
    cursor: "pointer",
    width: "100%",
    textAlign: "left",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "32px",
};

const filterSectionStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
};

const filterButtonGroupStyle = {
    display: "flex",
    gap: "8px",
};

const filterButtonStyle = (isActive) => ({
    background: isActive ? "#1e293b" : "white",
    color: isActive ? "white" : "#64748b",
    border: "1px solid #e2e8f0",
    padding: "8px 18px",
    borderRadius: "8px",
    fontSize: "14px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "all 0.2s",
});

const clearButtonStyle = {
    background: "none",
    border: "none",
    color: "#64748b",
    fontSize: "14px",
    cursor: "pointer",
    fontWeight: "500",
};

const taskListStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
};

const taskItemWrapperStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "20px 24px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    backgroundColor: "white",
};

const checkboxStyle = (completed) => ({
    width: "22px",
    height: "22px",
    borderRadius: "6px",
    border: completed ? "none" : "2px solid #cbd5e1",
    backgroundColor: completed ? "#0f172a" : "transparent",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "12px",
    marginRight: "16px",
    cursor: "pointer",
});

const taskTextStyle = (completed) => ({
    fontSize: "16px",
    color: completed ? "#cbd5e1" : "#334155",
    textDecoration: completed ? "line-through" : "none",
    fontWeight: "400",
});

const actionGroupStyle = {
    display: "flex",
    gap: "12px",
};


const emptyStateStyle = {
    textAlign: "center",
    padding: "60px",
    color: "#94a3b8",
    fontSize: "15px",
};

export default Home;