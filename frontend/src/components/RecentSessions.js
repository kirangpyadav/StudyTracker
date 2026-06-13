import React from "react";

function RecentSessions({ sessions }) {
    return (
        <div className="recent-sessions">
            <h2 className="section-title">Recent Sessions</h2>
            {sessions.length === 0 ? (
                <p className="empty-text">No sessions today</p>
            ) : (
                <div className="session-list">
                    {sessions.map((item) => (
                        <div className="session-item" key={item._id}>
                            <span className="session-subject">{item.subject}</span>
                            <span className="session-duration">
                                {Math.floor(item.duration / 60)} min
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default RecentSessions;
