const express = require("express");
const router = express.Router();
const Subject = require("../models/Subject");
const StudySession = require("../models/StudySession");

router.get("/", async (req, res) => {
    try {
        const subjects = await Subject.find();
        res.json(subjects);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post("/", async (req, res) => {
    try {
        const subject = new Subject({ name: req.body.name });
        await subject.save();
        res.status(201).json(subject);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const subject = await Subject.findById(req.params.id);
        if (!subject) {
            return res.status(404).json({ error: "Subject not found" });
        }

        const oldName = subject.name;
        subject.name = req.body.name;
        await subject.save();

        await StudySession.updateMany(
            { subject: oldName },
            { $set: { subject: req.body.name } }
        );

        res.json(subject);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete("/:id", async (req, res) => {
    try {
        const subject = await Subject.findByIdAndDelete(req.params.id);
        if (!subject) {
            return res.status(404).json({ error: "Subject not found" });
        }
        res.json({ message: "Subject deleted", subject });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
