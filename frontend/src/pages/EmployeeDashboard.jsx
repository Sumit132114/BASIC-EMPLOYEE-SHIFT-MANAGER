import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'sonner';

const MyShifts = () => {
    const [shifts, setShifts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchShifts = async () => {
            try {
                const res = await api.get('/employees/shifts');
                setShifts(res.data);
            } catch (err) {
                toast.error("Failed to load shifts");
            } finally {
                setLoading(false);
            }
        };
        fetchShifts();
    }, []);

    if (loading) return <div>Loading shifts...</div>;

    return (
        <div className="modern-card">
            <h4 className="fw-bold mb-4">My Assigned Shifts</h4>
            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>Date</th>
                            <th>Start Time</th>
                            <th>End Time</th>
                            <th>Status</th>
                            <th>Notes</th>
                        </tr>
                    </thead>
                    <tbody>
                        {shifts.length === 0 ? (
                            <tr><td colSpan="5" className="text-center py-4">No shifts assigned yet.</td></tr>
                        ) : (
                            shifts.map(shift => (
                                <tr key={shift.id}>
                                    <td className="fw-medium">{shift.shiftDate}</td>
                                    <td>{shift.startTime}</td>
                                    <td>{shift.endTime}</td>
                                    <td>
                                        <span className={`status-badge status-${shift.status}`}>
                                            {shift.status}
                                        </span>
                                    </td>
                                    <td className="text-muted">{shift.notes || '-'}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNotifs = async () => {
            try {
                const res = await api.get('/employees/notifications');
                setNotifications(res.data);
            } catch (err) {
                toast.error("Failed to load notifications");
            } finally {
                setLoading(false);
            }
        };
        fetchNotifs();
    }, []);

    if (loading) return <div>Loading notifications...</div>;

    return (
        <div className="modern-card">
            <h4 className="fw-bold mb-4">Notifications</h4>
            {notifications.length === 0 ? (
                <p className="text-muted text-center py-4">No notifications yet.</p>
            ) : (
                <div className="list-group">
                    {notifications.map(n => (
                        <div key={n.id} className="list-group-item list-group-item-action d-flex justify-content-between align-items-center p-3 mb-2 rounded border">
                            <div>
                                <h6 className="mb-1">{n.message}</h6>
                                <small className="text-muted">{new Date(n.createdAt).toLocaleString()}</small>
                            </div>
                            {!n.isRead && <span className="badge bg-primary rounded-pill">New</span>}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const EmployeeDashboard = () => {
    return (
        <div>
            <h2 className="fw-bold mb-4">Employee Dashboard</h2>
            <Routes>
                <Route path="/" element={<MyShifts />} />
                <Route path="/notifications" element={<Notifications />} />
            </Routes>
        </div>
    );
};

export default EmployeeDashboard;
