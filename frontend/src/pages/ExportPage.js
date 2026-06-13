import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import API from "../api/api";

function ExportPage() {
    const [monthlyReport, setMonthlyReport] = useState(null);
    const [weeklyReport, setWeeklyReport] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [monthlyRes, weeklyRes] = await Promise.all([
                    API.get("/reports/monthly"),
                    API.get("/reports/weekly")
                ]);
                setMonthlyReport(monthlyRes.data);
                setWeeklyReport(weeklyRes.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, []);

    const exportExcel = () => {
        if (!monthlyReport) return;

        const rows = [
            [`${monthlyReport.month} ${monthlyReport.year} Report`],
            [],
            ["Subject Ranking"],
            ["Rank", "Subject", "Hours"],
            ...monthlyReport.subjectRanking.map((s) => [s.rank, s.name, s.hours]),
            [],
            ["Weekly Breakdown"],
            ["Week", "Hours"],
            ...monthlyReport.weeklyBreakdown.map((w) => [w.week, w.hours]),
            [],
            ["Total Hours", monthlyReport.totalHours]
        ];

        const ws = XLSX.utils.aoa_to_sheet(rows);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Monthly Report");
        XLSX.writeFile(wb, `${monthlyReport.month}_${monthlyReport.year}_Report.xlsx`);
    };

    const exportPDF = () => {
        if (!monthlyReport) return;

        const doc = new jsPDF();
        let y = 20;

        doc.setFontSize(18);
        doc.text(`${monthlyReport.month} ${monthlyReport.year} Report`, 20, y);
        y += 15;

        doc.setFontSize(12);
        doc.text(`Total Hours: ${monthlyReport.totalHours}`, 20, y);
        y += 15;

        doc.setFontSize(14);
        doc.text("Subject Ranking", 20, y);
        y += 10;

        doc.setFontSize(11);
        monthlyReport.subjectRanking.forEach((s) => {
            doc.text(`${s.rank}. ${s.name} — ${s.hours}`, 25, y);
            y += 8;
        });

        y += 10;
        doc.setFontSize(14);
        doc.text("Weekly Breakdown", 20, y);
        y += 10;

        doc.setFontSize(11);
        monthlyReport.weeklyBreakdown.forEach((w) => {
            doc.text(`${w.week}: ${w.hours}`, 25, y);
            y += 8;
        });

        if (weeklyReport) {
            y += 10;
            doc.setFontSize(14);
            doc.text("Weekly Highlights", 20, y);
            y += 10;
            doc.setFontSize(11);
            doc.text(`Best Subject: ${weeklyReport.bestSubject}`, 25, y);
            y += 8;
            doc.text(`Most Productive Day: ${weeklyReport.mostProductiveDay}`, 25, y);
        }

        doc.save(`${monthlyReport.month}_${monthlyReport.year}_Report.pdf`);
    };

    return (
        <div className="page">
            <header className="page-header">
                <h2>Export Reports</h2>
                <p>Download your study data</p>
            </header>

            <div className="export-grid">
                <div className="export-card">
                    <span className="export-icon">📊</span>
                    <h3>Excel Export</h3>
                    <p>Download monthly report as .xlsx with subject ranking and weekly breakdown.</p>
                    <button className="btn btn-primary" onClick={exportExcel} disabled={!monthlyReport}>
                        Download Excel
                    </button>
                </div>

                <div className="export-card">
                    <span className="export-icon">📄</span>
                    <h3>PDF Export</h3>
                    <p>Download monthly report as .pdf with summary and highlights.</p>
                    <button className="btn btn-primary" onClick={exportPDF} disabled={!monthlyReport}>
                        Download PDF
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ExportPage;
