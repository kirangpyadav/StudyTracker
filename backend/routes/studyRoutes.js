const express = require("express");

const router = express.Router();

const StudySession =
require("../models/StudySession");

router.post("/save", async (req, res) => {

    try {

        const session =
        new StudySession(req.body);

        await session.save();

        res.status(201).json(session);

    } catch(err) {

        res.status(500).json({
            error: err.message
        });

    }

});

module.exports = router;