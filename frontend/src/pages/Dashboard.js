import React, { useState, useEffect } from "react";
import API from "../api/api";
import StatsCards from "../components/StatsCards";
import TimerCard from "../components/TimerCard";
import RecentSessions from "../components/RecentSessions";

function Dashboard() {
    const [stats, setStats] = useState(null);
    const [subjects, setSubjects] = useState([]);
    const [todaySessions, setTodaySessions] = useState([]);

    const fetchData = async () => {
        try {
            const [statsRes, subjectsRes, todayRes] = await Promise.all([
                API.get("/dashboard/stats"),
                API.get("/subjects"),
                API.get("/dashboard/today")
            ]);
            setStats(statsRes.data);
            setSubjects(subjectsRes.data);
            setTodaySessions(todayRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="page">
            <header className="page-header">
                <h2>Dashboard</h2>
                <p>Track your study progress</p>
            </header>

            <StatsCards stats={stats} />

            <div className="dashboard-grid">
                <TimerCard subjects={subjects} onSessionSaved={fetchData} />
                <RecentSessions sessions={todaySessions} />
            </div>
        </div>
    );
}

export default Dashboard;
