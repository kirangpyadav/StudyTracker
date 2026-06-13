import React, { useEffect } from "react";
import { formatTime } from "../utils/formatTime";
import { useStudyTimer } from "../hooks/useStudyTimer";

function TimerCard({ subjects, onSessionSaved }) {
    const { seconds, subject, setSubject, changeSubject, startTimer, pauseTimer, stopTimer } =
        useStudyTimer(onSessionSaved);

    useEffect(() => {
        if (subjects.length > 0 && !subject) {
            setSubject(subjects[0].name);
        }
    }, [subjects, subject, setSubject]);

    return (
        <div className="timer-card">
            <h2 className="section-title">Timer</h2>

            <select
                className="subject-select"
                value={subject}
                onChange={(e) => changeSubject(e.target.value)}
            >
                {subjects.map((sub) => (
                    <option key={sub._id} value={sub.name}>{sub.name}</option>
                ))}
            </select>

            <div className="timer-display">{formatTime(seconds)}</div>
            <p className="timer-subject">{subject}</p>

            <div className="timer-buttons">
                <button className="btn btn-start" onClick={startTimer}>Start</button>
                <button className="btn btn-pause" onClick={pauseTimer}>Pause</button>
                <button className="btn btn-stop" onClick={stopTimer}>Stop</button>
            </div>
        </div>
    );
}

export default TimerCard;
