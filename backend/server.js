const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const studyRoutes =
require("./routes/studyRoutes");
const subjectRoutes =
require("./routes/subjectRoutes");
const dashboardRoutes =
require("./routes/dashboardRoutes");
const reportRoutes =
require("./routes/reportRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/study", studyRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reports", reportRoutes);

mongoose.connect("mongodb://127.0.0.1:27017/study_tracker")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log(err);
});

app.get("/", (req, res) => {
    res.send("Backend Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});