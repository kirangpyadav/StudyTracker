const mongoose = require("mongoose");

const settingsSchema = new mongoose.Schema({
    dailyGoalHours: {
        type: Number,
        default: 6
    }
});

module.exports = mongoose.model("Settings", settingsSchema);
