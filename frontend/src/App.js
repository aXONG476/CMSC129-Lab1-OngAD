import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Trash from "./pages/Trash";
import AIChat from "./components/AIChat"; // 1. Import the chatbot

function App() {
    return (
        <Router>
            <div style={appContainerStyle}>
                <Sidebar />
                <div style={contentAreaStyle}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/trash" element={<Trash />} />
                    </Routes>
                </div>

                {/* 2. Add the chatbot here so it floats over everything */}
                {/* We use window.location.reload() as a simple way to refresh the page when the AI changes data */}
                <AIChat onRefresh={() => window.location.reload()} />
            </div>
        </Router>
    );
}

const appContainerStyle = {
    display: "flex",
    backgroundColor: "#f8fafc",
    minHeight: "100vh",
};

const contentAreaStyle = {
    flex: 1,
};

export default App;