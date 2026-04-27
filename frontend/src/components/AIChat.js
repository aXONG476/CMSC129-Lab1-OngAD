import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

function AIChat({ onRefresh, tasks = [] }) {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [awaitingConfirmation, setAwaitingConfirmation] = useState(false); // ADD THIS LINE
    const [pendingTaskId, setPendingTaskId] = useState(null); // Store task ID for deletion

    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    useEffect(() => { scrollToBottom(); }, [messages, loading, awaitingConfirmation]);

    // Send normal text messages
    const handleSend = async (textMessage = input) => {
        if (!textMessage.trim()) return;

        const userMsg = { role: "user", content: textMessage };
        setMessages(prev => [...prev, userMsg]);
        setInput("");
        setLoading(true);
        setAwaitingConfirmation(false);

        try {
            const history = messages.slice(-10);
            const { data } = await axios.post("http://localhost:5050/api/ai/chat", {
                message: textMessage,
                history: history,
                tasks: tasks
            });

            setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);

            if (data.needsConfirmation) {
                setAwaitingConfirmation(true);
                if (data.taskId) {
                    setPendingTaskId(data.taskId);
                }
            }

            if (data.refresh) onRefresh();

        } catch (err) {
            console.error('Chat error:', err);
            setMessages(prev => [...prev, { role: "assistant", content: "Error connecting to AI." }]);
        } finally {
            setLoading(false);
        }
    };

    const handleConfirmation = async (isConfirm) => {
        console.log("Confirmation clicked:", isConfirm);
        setLoading(true);
        setAwaitingConfirmation(false);

        setMessages(prev => [...prev, {
            role: "user",
            content: isConfirm ? "✅ Yes" : "❌ No"
        }]);

        try {
            // Send boolean values directly
            const { data } = await axios.post("http://localhost:5050/api/ai/chat", {
                confirm: isConfirm === true,  // Ensure it's a boolean
                cancel: isConfirm === false
            });

            console.log("Confirmation response:", data);

            setMessages(prev => [...prev, { role: "assistant", content: data.reply }]);

            if (data.refresh) {
                await onRefresh();
            }
        } catch (err) {
            console.error("Confirmation error:", err);
            setMessages(prev => [...prev, {
                role: "assistant",
                content: "❌ Error processing confirmation."
            }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={containerStyle}>
            <button onClick={() => setIsOpen(!isOpen)} style={toggleButtonStyle}>
                {isOpen ? "✖ Close" : "✨ Ask AI"}
            </button>

            {isOpen && (
                <div style={chatBoxStyle}>
                    <div style={headerStyle}>
                        <strong>TaskFlow AI</strong>
                        <span style={{ fontSize: '12px', marginLeft: '8px', color: '#64748b' }}>
                            (Can delete/edit tasks)
                        </span>
                    </div>

                    <div style={historyStyle}>
                        {messages.length === 0 && (
                            <div style={emptyStateStyle}>
                                <p>💡 Try these commands:</p>
                                <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
                                    <li>"Delete CMSC Lab"</li>
                                    <li>"Delete task 2"</li>
                                    <li>"Complete homework"</li>
                                </ul>
                            </div>
                        )}

                        {messages.map((m, i) => (
                            <div key={i} style={{ textAlign: m.role === 'user' ? 'right' : 'left', marginBottom: '8px' }}>
                                <span style={m.role === 'user' ? userBubbleStyle : aiBubbleStyle}>
                                    {m.content}
                                </span>
                            </div>
                        ))}

                        {/* Render Confirm/Cancel Buttons if AI asked for confirmation */}
                        {awaitingConfirmation && !loading && (
                            <div style={confirmationBoxStyle}>
                                <div style={confirmationMessageStyle}>
                                    <p style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: '500' }}>
                                        ⚠️ Confirm this action?
                                    </p>
                                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                                        <button
                                            onClick={() => handleConfirmation(true)}
                                            style={confirmBtnStyle}
                                        >
                                            ✔️ Yes
                                        </button>
                                        <button
                                            onClick={() => handleConfirmation(false)}
                                            style={cancelBtnStyle}
                                        >
                                            ✖️ No
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {loading && (
                            <div style={{ fontSize: '13px', color: '#94a3b8', textAlign: 'center' }}>
                                AI is thinking...
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div style={inputContainerStyle}>
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && !awaitingConfirmation && !loading && handleSend()}
                            placeholder="Type a command..."
                            style={inputStyle}
                            disabled={awaitingConfirmation || loading}
                        />
                        <button
                            onClick={() => handleSend()}
                            disabled={loading || awaitingConfirmation || !input.trim()}
                            style={sendButtonStyle}
                        >
                            Send
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

/* ========== STYLES ========== */
const containerStyle = {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '12px'
};

const toggleButtonStyle = {
    padding: '12px 20px',
    borderRadius: '30px',
    backgroundColor: '#0f172a',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    transition: 'all 0.2s'
};

const chatBoxStyle = {
    width: '380px',
    height: '500px',
    backgroundColor: 'white',
    border: '1px solid #e2e8f0',
    borderRadius: '16px',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
    overflow: 'hidden'
};

const headerStyle = {
    padding: '16px',
    backgroundColor: '#f8fafc',
    borderBottom: '1px solid #e2e8f0',
    color: '#0f172a',
    fontWeight: '600'
};

const historyStyle = {
    flex: 1,
    padding: '16px',
    overflowY: 'auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    backgroundColor: '#ffffff'
};

const emptyStateStyle = {
    color: '#64748b',
    fontSize: '14px',
    textAlign: 'center',
    marginTop: '20px',
    padding: '16px',
    backgroundColor: '#f8fafc',
    borderRadius: '12px'
};

const userBubbleStyle = {
    display: 'inline-block',
    backgroundColor: '#0f172a',
    color: 'white',
    padding: '10px 14px',
    borderRadius: '16px 16px 4px 16px',
    fontSize: '14px',
    maxWidth: '85%',
    textAlign: 'left',
    wordWrap: 'break-word'
};

const aiBubbleStyle = {
    display: 'inline-block',
    backgroundColor: '#f1f5f9',
    color: '#1e293b',
    padding: '10px 14px',
    borderRadius: '16px 16px 16px 4px',
    fontSize: '14px',
    maxWidth: '85%',
    textAlign: 'left',
    wordWrap: 'break-word'
};

const confirmationBoxStyle = {
    display: 'flex',
    gap: '10px',
    marginTop: '10px',
    justifyContent: 'center',
    animation: 'fadeIn 0.3s'
};

const confirmationMessageStyle = {
    backgroundColor: '#fef3c7',
    padding: '12px',
    borderRadius: '12px',
    width: '100%',
    textAlign: 'center',
    border: '1px solid #fde68a'
};

const confirmBtnStyle = {
    padding: '8px 20px',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '500',
    transition: 'all 0.2s'
};

const cancelBtnStyle = {
    padding: '8px 20px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '500',
    transition: 'all 0.2s'
};

const inputContainerStyle = {
    display: 'flex',
    padding: '12px',
    borderTop: '1px solid #e2e8f0',
    gap: '8px',
    backgroundColor: 'white'
};

const inputStyle = {
    flex: 1,
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    outline: 'none',
    fontSize: '14px',
    transition: 'border-color 0.2s'
};

const sendButtonStyle = {
    padding: '8px 20px',
    backgroundColor: '#0f172a',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'all 0.2s'
};

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

export default AIChat;