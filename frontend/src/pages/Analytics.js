import React, { useState, useEffect } from "react";
import API from "../api/api";
import SubjectPieChart from "../components/charts/SubjectPieChart";
import WeeklyBarChart from "../components/charts/WeeklyBarChart";
import DailyLineChart from "../components/charts/DailyLineChart";
import { formatHoursMinutes } from "../utils/formatTime";

function Analytics() {
    const [weekly, setWeekly] = useState(null);
    const [monthly, setMonthly] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [weeklyRes, monthlyRes] = await Promise.all([
                    API.get("/dashboard/weekly"),
                    API.get("/dashboard/monthly")
                ]);
                setWeekly(weeklyRes.data);
                setMonthly(monthlyRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    return (
        <div className="page">
            <header className="page-header">
                <h2>Analytics</h2>
                <p>Visualize your study patterns</p>
            </header>

            <div className="analytics-grid">
                <div className="panel">
                    <h3 className="panel-title">Subject Distribution</h3>
                    <SubjectPieChart data={weekly?.subjectDistribution} />
                </div>

                <div className="panel">
                    <h3 className="panel-title">Weekly Study Trend</h3>
                    <WeeklyBarChart data={weekly?.dailyTrend} />
                </div>

                <div className="panel panel-wide">
                    <h3 className="panel-title">
                        Daily Trend — {monthly?.month} {monthly?.year}
                    </h3>
                    <DailyLineChart data={monthly?.dailyTrend} />
                </div>

                <div className="panel">
                    <h3 className="panel-title">Monthly Weekly Breakdown</h3>
                    <WeeklyBarChart
                        data={monthly?.weeklyBreakdown?.map((w) => ({
                            day: w.week,
                            duration: w.duration
                        }))}
                    />
                </div>
            </div>

            {weekly && (
                <div className="summary-bar">
                    This week: <strong>{formatHoursMinutes(weekly.totalDuration)}</strong>
                    {monthly && (
                        <> &nbsp;|&nbsp; This month: <strong>{formatHoursMinutes(monthly.totalDuration)}</strong></>
                    )}
                </div>
            )}
        </div>
    );
}

export default Analytics;
