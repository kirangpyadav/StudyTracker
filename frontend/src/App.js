import React from "react";
import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import Streaks from "./pages/Streaks";
import Subjects from "./pages/Subjects";
import ExportPage from "./pages/ExportPage";
import Widget from "./pages/Widget";
import "./App.css";

function AppLayout() {
    const location = useLocation();
    const isWidget = location.pathname === "/widget";

    if (isWidget) {
        return <Widget />;
    }

    return (
        <div className="app-layout">
            <Sidebar />
            <main className="main-content">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/analytics" element={<Analytics />} />
                    <Route path="/reports" element={<Reports />} />
                    <Route path="/streaks" element={<Streaks />} />
                    <Route path="/subjects" element={<Subjects />} />
                    <Route path="/export" element={<ExportPage />} />
                </Routes>
            </main>
        </div>
    );
}

function App() {
    return (
        <HashRouter>
            <Routes>
                <Route path="/widget" element={<Widget />} />
                <Route path="/*" element={<AppLayout />} />
            </Routes>
        </HashRouter>
    );
}

export default App;
