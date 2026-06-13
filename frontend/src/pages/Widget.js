import React, { useEffect, useState } from "react";
import API from "../api/api";
import { formatTime } from "../utils/formatTime";
import { useStudyTimer } from "../hooks/useStudyTimer";
import "./Widget.css";

function Widget() {
    const [subjects, setSubjects] = useState([]);
    const { seconds, subject, setSubject, changeSubject, startTimer, pauseTimer, stopTimer } =
        useStudyTimer();

    useEffect(() => {
        API.get("/subjects").then((res) => {
            setSubjects(res.data);
            if (res.data.length > 0) setSubject(res.data[0].name);
        }).catch(console.error);
    }, [setSubject]);

    return (
        <div className="widget-container">
            <div className="widget-drag-bar">Study Tracker</div>
            <select
                className="widget-select"
                value={subject}
                onChange={(e) => changeSubject(e.target.value)}
            >
                {subjects.map((s) => (
                    <option key={s._id} value={s.name}>{s.name}</option>
                ))}
            </select>
            <div className="widget-timer">{formatTime(seconds)}</div>
            <div className="widget-buttons">
                <button onClick={startTimer}>▶</button>
                <button onClick={pauseTimer}>⏸</button>
                <button onClick={stopTimer}>⏹</button>
            </div>
        </div>
    );
}

export default Widget;
