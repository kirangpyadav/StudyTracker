import React, { useState, useEffect } from "react";
import API from "../api/api";

function Reports() {
    const [weeklyReport, setWeeklyReport] = useState(null);
    const [monthlyReport, setMonthlyReport] = useState(null);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const [weeklyRes, monthlyRes] = await Promise.all([
                    API.get("/reports/weekly"),
                    API.get("/reports/monthly")
                ]);
                setWeeklyReport(weeklyRes.data);
                setMonthlyReport(monthlyRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchReports();
    }, []);

    return (
        <div className="page">
            <header className="page-header">
                <h2>Reports</h2>
                <p>Weekly and monthly summaries</p>
            </header>

            <div className="reports-grid">
                <div className="panel">
                    <h3 className="panel-title">Weekly Summary</h3>
                    {weeklyReport ? (
                        <>
                            <p className="report-period">
                                {weeklyReport.weekStart} — {weeklyReport.weekEnd}
                            </p>
                            <table className="report-table">
                                <thead>
                                    <tr>
                                        <th>Subject</th>
                                        <th>Hours</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {weeklyReport.subjects.map((s) => (
                                        <tr key={s.name}>
                                            <td>{s.name}</td>
                                            <td>{s.hours}</td>
                                        </tr>
                                    ))}
                                    <tr className="total-row">
                                        <td><strong>Total</strong></td>
                                        <td><strong>{weeklyReport.totalHours}</strong></td>
                                    </tr>
                                </tbody>
                            </table>
                            <div className="report-highlights">
                                <div className="highlight">
                                    <span>Best Subject</span>
                                    <strong>{weeklyReport.bestSubject}</strong>
                                </div>
                                <div className="highlight">
                                    <span>Most Productive Day</span>
                                    <strong>{weeklyReport.mostProductiveDay}</strong>
                                </div>
                            </div>
                        </>
                    ) : (
                        <p className="empty-text">Loading...</p>
                    )}
                </div>

                <div className="panel">
                    <h3 className="panel-title">
                        Monthly Summary — {monthlyReport?.month} {monthlyReport?.year}
                    </h3>
                    {monthlyReport ? (
                        <>
                            <div className="monthly-total">
                                <span>Total Hours</span>
                                <strong>{monthlyReport.totalHours}</strong>
                            </div>

                            <h4 className="sub-title">Subject Ranking</h4>
                            <table className="report-table">
                                <thead>
                                    <tr>
                                        <th>Rank</th>
                                        <th>Subject</th>
                                        <th>Hours</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {monthlyReport.subjectRanking.map((s) => (
                                        <tr key={s.name}>
                                            <td>#{s.rank}</td>
                                            <td>{s.name}</td>
                                            <td>{s.hours}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>

                            <h4 className="sub-title">Weekly Breakdown</h4>
                            <table className="report-table">
                                <thead>
                                    <tr>
                                        <th>Week</th>
                                        <th>Hours</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {monthlyReport.weeklyBreakdown.map((w) => (
                                        <tr key={w.week}>
                                            <td>{w.week}</td>
                                            <td>{w.hours}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </>
                    ) : (
                        <p className="empty-text">Loading...</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Reports;
