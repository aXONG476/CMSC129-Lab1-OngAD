import { useState } from "react";

function TaskModal({ onSave, onClose, existingTask }) {
    const [title, setTitle] = useState(existingTask?.title || "");
    const [description, setDescription] = useState(existingTask?.description || "");

    const handleSubmit = () => {
        if (!title.trim()) return;
        onSave({ title, description });
        onClose();
    };

    return (
        <div style={overlayStyle}>
            <div style={modalCardStyle}>

                {/* Header */}
                <div style={headerStyle}>
                    <h2 style={titleStyle}>
                        {existingTask ? "Edit Task" : "Add Task"}
                    </h2>
                    <button style={closeButtonStyle} onClick={onClose}>
                        ✕
                    </button>
                </div>

                <div style={dividerStyle} />

                {/* Body */}
                <div style={bodyStyle}>

                    {/* Task Title */}
                    <label style={labelStyle}>Task Title</label>
                    <input
                        style={inputStyle}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    {/* Description */}
                    <label style={{ ...labelStyle, marginTop: "20px" }}>
                        Description (optional)
                    </label>
                    <textarea
                        style={textareaStyle}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Add more details..."
                    />
                </div>

                {/* Footer */}
                <div style={footerStyle}>
                    <button style={cancelButtonStyle} onClick={onClose}>
                        Cancel
                    </button>

                    <button style={saveButtonStyle} onClick={handleSubmit}>
                        ✓ Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
}

/* ================= STYLES ================= */

const overlayStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(15, 23, 42, 0.4)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backdropFilter: "blur(3px)",
    zIndex: 1000,
};

const modalCardStyle = {
    background: "white",
    width: "520px",
    borderRadius: "16px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
    padding: "24px 0",
};

const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 24px",
};

const titleStyle = {
    fontSize: "20px",
    fontWeight: "600",
    margin: 0,
    color: "#0f172a",
};

const closeButtonStyle = {
    background: "transparent",
    border: "none",
    fontSize: "18px",
    cursor: "pointer",
    color: "#334155",
};

const dividerStyle = {
    height: "1px",
    background: "#e2e8f0",
    margin: "16px 0",
};

const bodyStyle = {
    padding: "0 24px",
};

const labelStyle = {
    fontSize: "14px",
    fontWeight: "500",
    color: "#334155",
    display: "block",
    marginBottom: "6px",
};

const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    outline: "none",
};

const textareaStyle = {
    width: "100%",
    minHeight: "80px",
    padding: "12px 14px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    fontSize: "14px",
    resize: "none",
    outline: "none",
};

const footerStyle = {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    padding: "20px 24px 0 24px",
};

const cancelButtonStyle = {
    background: "#f1f5f9",
    border: "1px solid #e2e8f0",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "500",
};

const saveButtonStyle = {
    background: "#0f172a",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "500",
};

export default TaskModal;