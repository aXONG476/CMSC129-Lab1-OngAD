import { useEffect, useState } from "react";
import { getTrash, restoreTask, emptyTrash } from "../services/api";

function Trash() {
    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => {
        const res = await getTrash();
        setTasks(res.data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleRestoreAll = async () => {
        for (const task of tasks) {
            await restoreTask(task._id);
        }
        fetchTasks();
    };

    return (
        <div style={pageWrapperStyle}>
            <div style={cardStyle}>
                {/* Header Section */}
                <div style={headerStyle}>
                    <div style={headerLeftStyle}>
                        <div style={iconSquareStyle}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                        </div>
                        <div>
                            <h1 style={pageTitleStyle}>Trash</h1>
                            <span style={itemCountStyle}>{tasks.length} item{tasks.length !== 1 ? 's' : ''}</span>
                        </div>
                    </div>

                    <div style={buttonGroupStyle}>
                        <button style={outlineButtonStyle} onClick={handleRestoreAll} disabled={tasks.length === 0}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><path d="M1 4v6h6M23 20v-6h-6"></path><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg>
                            Restore All
                        </button>
                        <button style={dangerButtonStyle} onClick={() => { if(window.confirm("Empty trash?")) emptyTrash().then(fetchTasks) }} disabled={tasks.length === 0}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '8px'}}><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                            Empty Trash
                        </button>
                    </div>
                </div>

                {/* Divider */}
                <hr style={dividerStyle} />

                {/* Task List */}
                <div style={taskListStyle}>
                    {tasks.map((task) => (
                        <div key={task._id} style={taskItemStyle}>
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" style={{marginRight: '12px'}}><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                            <span style={taskTitleStyle}>{task.title}</span>
                            <button style={innerRestoreStyle} onClick={() => restoreTask(task._id).then(fetchTasks)}>Restore</button>
                        </div>
                    ))}
                    {tasks.length === 0 && <div style={emptyStateStyle}>No items in trash</div>}
                </div>
            </div>
        </div>
    );
}

/* ================= STYLES ================= */

const pageWrapperStyle = {
    marginLeft: "280px", // Sidebar width
    padding: "48px",
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
};

const cardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    padding: "32px",
    maxWidth: "1000px",
    margin: "0 auto",
};

const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "24px",
};

const headerLeftStyle = {
    display: "flex",
    alignItems: "center",
    gap: "16px",
};

const iconSquareStyle = {
    width: "48px",
    height: "48px",
    backgroundColor: "#f1f5f9",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
};

const pageTitleStyle = {
    fontSize: "24px",
    fontWeight: "600",
    color: "#0f172a",
    margin: 0,
};

const itemCountStyle = {
    fontSize: "14px",
    color: "#64748b",
};

const buttonGroupStyle = {
    display: "flex",
    gap: "12px",
};

const outlineButtonStyle = {
    display: "flex",
    alignItems: "center",
    padding: "8px 16px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    backgroundColor: "white",
    color: "#334155",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
};

const dangerButtonStyle = {
    display: "flex",
    alignItems: "center",
    padding: "8px 16px",
    borderRadius: "8px",
    border: "1px solid #fee2e2",
    backgroundColor: "white",
    color: "#ef4444",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
};

const dividerStyle = {
    border: "none",
    borderTop: "1px solid #f1f5f9",
    margin: "0 0 32px 0",
};

const taskListStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
};

const taskItemStyle = {
    display: "flex",
    alignItems: "center",
    padding: "16px 20px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    backgroundColor: "white",
};

const taskTitleStyle = {
    fontSize: "15px",
    color: "#64748b",
    textDecoration: "line-through",
    flex: 1,
};

const innerRestoreStyle = {
    background: "none",
    border: "none",
    color: "#64748b",
    fontSize: "13px",
    cursor: "pointer",
    textDecoration: "underline",
};

const emptyStateStyle = {
    textAlign: "center",
    padding: "40px",
    color: "#94a3b8",
};

export default Trash;