import React, { useState, useEffect } from "react";
import API from "../api/api";
import SubjectManager from "../components/SubjectManager";

function Subjects() {
    const [subjects, setSubjects] = useState([]);

    const fetchSubjects = async () => {
        try {
            const res = await API.get("/subjects");
            setSubjects(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchSubjects();
    }, []);

    return (
        <div className="page">
            <header className="page-header">
                <h2>Subjects</h2>
                <p>Manage your study subjects</p>
            </header>
            <SubjectManager subjects={subjects} onUpdate={fetchSubjects} />
        </div>
    );
}

export default Subjects;
