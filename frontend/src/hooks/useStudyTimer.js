import { useState, useRef } from "react";
import API from "../api/api";

export function useStudyTimer(onSessionSaved) {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [subject, setSubject] = useState("");
    const intervalRef = useRef(null);

    const saveSession = async (subjectName, duration) => {
        if (duration <= 0 || !subjectName) return;
        await API.post("/study/save", { subject: subjectName, duration });
        onSessionSaved?.();
    };

    const startTimer = () => {
        if (isRunning) return;
        setIsRunning(true);
        intervalRef.current = setInterval(() => {
            setSeconds((prev) => prev + 1);
        }, 1000);
    };

    const pauseTimer = () => {
        clearInterval(intervalRef.current);
        setIsRunning(false);
    };

    const stopTimer = async () => {
        clearInterval(intervalRef.current);
        setIsRunning(false);

        if (seconds > 0) {
            try {
                await saveSession(subject, seconds);
            } catch (err) {
                console.error(err);
            }
        }
        setSeconds(0);
    };

    const changeSubject = async (newSubject) => {
        if (newSubject === subject) return;

        const wasRunning = isRunning;
        const elapsed = seconds;
        const previousSubject = subject;

        clearInterval(intervalRef.current);

        if (elapsed > 0 && previousSubject) {
            try {
                await saveSession(previousSubject, elapsed);
            } catch (err) {
                console.error(err);
            }
        }

        setSeconds(0);
        setSubject(newSubject);

        if (wasRunning) {
            setIsRunning(true);
            intervalRef.current = setInterval(() => {
                setSeconds((prev) => prev + 1);
            }, 1000);
        } else {
            setIsRunning(false);
        }
    };

    return {
        seconds,
        isRunning,
        subject,
        setSubject,
        changeSubject,
        startTimer,
        pauseTimer,
        stopTimer
    };
}
