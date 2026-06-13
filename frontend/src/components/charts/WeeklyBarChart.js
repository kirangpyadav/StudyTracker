import React from "react";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";
import { formatHoursDecimal } from "../../utils/formatTime";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function WeeklyBarChart({ data }) {
    if (!data || data.length === 0) {
        return <p className="empty-text">No data for this week</p>;
    }

    const chartData = {
        labels: data.map((d) => d.day),
        datasets: [{
            label: "Study Hours",
            data: data.map((d) => formatHoursDecimal(d.duration)),
            backgroundColor: "#3b82f6",
            borderRadius: 8
        }]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false }
        },
        scales: {
            x: { ticks: { color: "#94a3b8" }, grid: { color: "#334155" } },
            y: { ticks: { color: "#94a3b8" }, grid: { color: "#334155" }, title: { display: true, text: "Hours", color: "#94a3b8" } }
        }
    };

    return (
        <div className="chart-container">
            <Bar data={chartData} options={options} />
        </div>
    );
}

export default WeeklyBarChart;
