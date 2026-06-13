import React, { useState } from "react";
import API from "../api/api";

function SubjectManager({ subjects, onUpdate }) {
    const [newSubject, setNewSubject] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editName, setEditName] = useState("");

    const addSubject = async () => {
        if (!newSubject.trim()) return;
        try {
            await API.post("/subjects", { name: newSubject.trim() });
            setNewSubject("");
            onUpdate();
        } catch (err) {
            console.error(err);
        }
    };

    const startEdit = (sub) => {
        setEditingId(sub._id);
        setEditName(sub.name);
    };

    const saveEdit = async (id) => {
        if (!editName.trim()) return;
        try {
            await API.put(`/subjects/${id}`, { name: editName.trim() });
            setEditingId(null);
            onUpdate();
        } catch (err) {
            console.error(err);
        }
    };

    const deleteSubject = async (id) => {
        if (!window.confirm("Delete this subject?")) return;
        try {
            await API.delete(`/subjects/${id}`);
            onUpdate();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="subject-manager">
            <h2 className="section-title">Subject Management</h2>

            <div className="add-subject-row">
                <input
                    type="text"
                    placeholder="Add new subject..."
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addSubject()}
                />
                <button className="btn btn-primary" onClick={addSubject}>Add</button>
            </div>

            <div className="subject-list">
                {subjects.map((sub) => (
                    <div className="subject-row" key={sub._id}>
                        {editingId === sub._id ? (
                            <>
                                <input
                                    type="text"
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && saveEdit(sub._id)}
                                />
                                <button className="btn btn-sm btn-primary" onClick={() => saveEdit(sub._id)}>Save</button>
                                <button className="btn btn-sm btn-secondary" onClick={() => setEditingId(null)}>Cancel</button>
                            </>
                        ) : (
                            <>
                                <span className="subject-name">{sub.name}</span>
                                <div className="subject-actions">
                                    <button className="btn btn-sm btn-secondary" onClick={() => startEdit(sub)}>Edit</button>
                                    <button className="btn btn-sm btn-danger" onClick={() => deleteSubject(sub._id)}>Delete</button>
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default SubjectManager;
