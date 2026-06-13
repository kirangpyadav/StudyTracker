import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const COLORS = ["#3b82f6", "#22c55e", "#f97316", "#8b5cf6", "#ef4444", "#06b6d4", "#eab308"];

function SubjectPieChart({ data }) {
    if (!data || data.length === 0) {
        return <p className="empty-text">No data for this period</p>;
    }

    const chartData = {
        labels: data.map((d) => `${d.subject} (${d.percentage}%)`),
        datasets: [{
            data: data.map((d) => d.duration),
            backgroundColor: COLORS.slice(0, data.length),
            borderWidth: 0
        }]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { position: "bottom", labels: { color: "#94a3b8", padding: 16 } }
        }
    };

    return (
        <div className="chart-container">
            <Pie data={chartData} options={options} />
        </div>
    );
}

export default SubjectPieChart;
