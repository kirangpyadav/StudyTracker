import React from "react";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler } from "chart.js";
import { Line } from "react-chartjs-2";
import { formatHoursDecimal } from "../../utils/formatTime";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

function DailyLineChart({ data }) {
    if (!data || data.length === 0) {
        return <p className="empty-text">No data available</p>;
    }

    const chartData = {
        labels: data.map((d) => d.date?.slice(5) || d.day),
        datasets: [{
            label: "Study Hours",
            data: data.map((d) => formatHoursDecimal(d.duration)),
            borderColor: "#22c55e",
            backgroundColor: "rgba(34, 197, 94, 0.1)",
            fill: true,
            tension: 0.4,
            pointBackgroundColor: "#22c55e"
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
            <Line data={chartData} options={options} />
        </div>
    );
}

export default DailyLineChart;
