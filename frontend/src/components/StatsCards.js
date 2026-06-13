import React from "react";
import { formatHoursMinutes } from "../utils/formatTime";

const icons = {
    today: "⏱",
    streak: "🔥",
    subjects: "📚",
    sessions: "📋"
};

function StatsCards({ stats }) {
    if (!stats) return null;

    const cards = [
        { label: "Today's Total", value: formatHoursMinutes(stats.todayTotal), icon: icons.today, color: "#3b82f6" },
        { label: "Current Streak", value: `${stats.currentStreak} Days`, icon: icons.streak, color: "#f97316" },
        { label: "Subjects", value: stats.subjectCount, icon: icons.subjects, color: "#8b5cf6" },
        { label: "Sessions Today", value: stats.sessionCount, icon: icons.sessions, color: "#22c55e" }
    ];

    return (
        <div className="stats-grid">
            {cards.map((card) => (
                <div className="stat-card" key={card.label} style={{ borderTopColor: card.color }}>
                    <div className="stat-icon">{card.icon}</div>
                    <div className="stat-info">
                        <span className="stat-label">{card.label}</span>
                        <span className="stat-value">{card.value}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default StatsCards;
