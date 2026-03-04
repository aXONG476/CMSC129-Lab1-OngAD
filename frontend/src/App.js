import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Trash from "./pages/Trash";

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