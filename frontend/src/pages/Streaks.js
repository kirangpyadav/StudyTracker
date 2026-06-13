import React, { useState, useEffect } from "react";
import API from "../api/api";
import { formatHoursMinutes } from "../utils/formatTime";

function Streaks() {
    const [streak, setStreak] = useState(null);
    const [goalHours, setGoalHours] = useState(6);

    const fetchStreak = async () => {
        try {
            const res = await API.get("/dashboard/streak");
            setStreak(res.data);
            setGoalHours(res.data.dailyGoalHours);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchStreak();
    }, []);

    const saveGoal = async () => {
        try {
            await API.put("/dashboard/settings", { dailyGoalHours: goalHours });
            fetchStreak();
        } catch (err) {
            console.error(err);
        }
    };

    if (!streak) return <div className="page"><p className="empty-text">Loading...</p></div>;

    const progress = Math.min((streak.todayTotal / streak.goalTarget) * 100, 100);

    return (
        <div className="page">
            <header className="page-header">
                <h2>Streak System</h2>
                <p>Stay consistent with your study goals</p>
            </header>

            <div className="streak-grid">
                <div className="streak-card current">
                    <span className="streak-icon">🔥</span>
                    <span className="streak-label">Current Streak</span>
                    <span className="streak-value">{streak.currentStreak} Days</span>
                </div>

                <div className="streak-card best">
                    <span className="streak-icon">🏆</span>
                    <span className="streak-label">Best Streak</span>
                    <span className="streak-value">{streak.bestStreak} Days</span>
                </div>
            </div>

            <div className="panel goal-panel">
                <h3 className="panel-title">Daily Goal</h3>

                <div className="goal-setting">
                    <label>Study Goal (hours/day)</label>
                    <div className="goal-input-row">
                        <input
                            type="number"
                            min="1"
                            max="24"
                            value={goalHours}
                            onChange={(e) => setGoalHours(Number(e.target.value))}
                        />
                        <button className="btn btn-primary" onClick={saveGoal}>Save Goal</button>
                    </div>
                </div>

                <div className="goal-progress">
                    <div className="goal-progress-header">
                        <span>Today's Progress</span>
                        <span>{formatHoursMinutes(streak.todayTotal)} / {streak.dailyGoalHours}h</span>
                    </div>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                    <p className="goal-percent">{Math.round(progress)}% complete</p>
                </div>
            </div>
        </div>
    );
}

export default Streaks;
