const express = require("express");
const router = express.Router();
const StudySession = require("../models/StudySession");
const Subject = require("../models/Subject");
const Settings = require("../models/Settings");
const { calculateStreaks } = require("../utils/streak");
const {
    startOfDay,
    endOfDay,
    startOfWeek,
    endOfWeek,
    startOfMonth,
    endOfMonth,
    DAY_NAMES
} = require("../utils/dateHelpers");

async function getSettings() {
    let settings = await Settings.findOne();
    if (!settings) {
        settings = await Settings.create({ dailyGoalHours: 6 });
    }
    return settings;
}

router.get("/today", async (req, res) => {
    try {
        const today = startOfDay();
        const sessions = await StudySession.find({ date: { $gte: today } }).sort({ date: -1 });
        res.json(sessions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/stats", async (req, res) => {
    try {
        const today = startOfDay();
        const todaySessions = await StudySession.find({ date: { $gte: today } });
        const allSessions = await StudySession.find();
        const subjects = await Subject.find();
        const settings = await getSettings();
        const { currentStreak, bestStreak } = calculateStreaks(allSessions);

        const todayTotal = todaySessions.reduce((sum, s) => sum + s.duration, 0);
        const goalSeconds = settings.dailyGoalHours * 3600;

        res.json({
            todayTotal,
            currentStreak,
            bestStreak,
            subjectCount: subjects.length,
            sessionCount: todaySessions.length,
            dailyGoalHours: settings.dailyGoalHours,
            goalProgress: todayTotal,
            goalTarget: goalSeconds
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put("/settings", async (req, res) => {
    try {
        const settings = await getSettings();
        if (req.body.dailyGoalHours !== undefined) {
            settings.dailyGoalHours = req.body.dailyGoalHours;
        }
        await settings.save();
        res.json(settings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/weekly", async (req, res) => {
    try {
        const weekStart = startOfWeek();
        const weekEnd = endOfWeek();
        const sessions = await StudySession.find({
            date: { $gte: weekStart, $lte: weekEnd }
        });

        const dailyMap = {};
        for (let i = 0; i < 7; i++) {
            const d = new Date(weekStart);
            d.setDate(d.getDate() + i);
            dailyMap[d.getTime()] = { day: DAY_NAMES[d.getDay()], date: d.toISOString().split("T")[0], duration: 0 };
        }

        const subjectMap = {};
        sessions.forEach((s) => {
            const d = new Date(s.date);
            d.setHours(0, 0, 0, 0);
            if (dailyMap[d.getTime()]) {
                dailyMap[d.getTime()].duration += s.duration;
            }
            subjectMap[s.subject] = (subjectMap[s.subject] || 0) + s.duration;
        });

        const totalDuration = sessions.reduce((sum, s) => sum + s.duration, 0);
        const dailyTrend = Object.values(dailyMap);
        const subjectDistribution = Object.entries(subjectMap).map(([subject, duration]) => ({
            subject,
            duration,
            percentage: totalDuration > 0 ? Math.round((duration / totalDuration) * 100) : 0
        }));

        res.json({ dailyTrend, subjectDistribution, totalDuration });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/monthly", async (req, res) => {
    try {
        const monthStart = startOfMonth();
        const monthEnd = endOfMonth();
        const sessions = await StudySession.find({
            date: { $gte: monthStart, $lte: monthEnd }
        });

        const subjectMap = {};
        sessions.forEach((s) => {
            subjectMap[s.subject] = (subjectMap[s.subject] || 0) + s.duration;
        });

        const totalDuration = sessions.reduce((sum, s) => sum + s.duration, 0);
        const subjectRanking = Object.entries(subjectMap)
            .map(([subject, duration]) => ({ subject, duration }))
            .sort((a, b) => b.duration - a.duration);

        const weeklyBreakdown = [];
        const weeksInMonth = Math.ceil((monthEnd.getDate() - monthStart.getDate() + 1) / 7);
        for (let w = 0; w < weeksInMonth; w++) {
            const wStart = new Date(monthStart);
            wStart.setDate(wStart.getDate() + w * 7);
            const wEnd = new Date(wStart);
            wEnd.setDate(wEnd.getDate() + 6);
            if (wEnd > monthEnd) wEnd.setTime(monthEnd.getTime());

            const weekDuration = sessions
                .filter((s) => {
                    const d = new Date(s.date);
                    return d >= wStart && d <= wEnd;
                })
                .reduce((sum, s) => sum + s.duration, 0);

            weeklyBreakdown.push({ week: `Week ${w + 1}`, duration: weekDuration });
        }

        const dailyMap = {};
        sessions.forEach((s) => {
            const key = new Date(s.date).toISOString().split("T")[0];
            dailyMap[key] = (dailyMap[key] || 0) + s.duration;
        });
        const dailyTrend = Object.entries(dailyMap)
            .map(([date, duration]) => ({ date, duration }))
            .sort((a, b) => a.date.localeCompare(b.date));

        res.json({
            totalDuration,
            subjectRanking,
            weeklyBreakdown,
            dailyTrend,
            month: monthStart.toLocaleString("default", { month: "long" }),
            year: monthStart.getFullYear()
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get("/streak", async (req, res) => {
    try {
        const allSessions = await StudySession.find();
        const settings = await getSettings();
        const { currentStreak, bestStreak } = calculateStreaks(allSessions);
        const today = startOfDay();
        const todayTotal = allSessions
            .filter((s) => new Date(s.date) >= today)
            .reduce((sum, s) => sum + s.duration, 0);

        res.json({
            currentStreak,
            bestStreak,
            dailyGoalHours: settings.dailyGoalHours,
            todayTotal,
            goalTarget: settings.dailyGoalHours * 3600
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
