import React, { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import api from '../services/api';
import { toast } from 'sonner';

const EmployeesList = () => {
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchEmployees = async () => {
        try {
            const res = await api.get('/admin/employees');
            setEmployees(res.data);
        } catch (err) {
            toast.error("Failed to load employees");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this employee?")) return;
        try {
            await api.delete(`/admin/employees/${id}`);
            toast.success("Employee deleted");
            fetchEmployees();
        } catch (err) {
            toast.error("Failed to delete employee");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="modern-card">
            <h4 className="fw-bold mb-4">Manage Employees</h4>
            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Joined</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(emp => (
                            <tr key={emp.id}>
                                <td className="fw-medium">{emp.fullName}</td>
                                <td>{emp.email}</td>
                                <td><span className="badge bg-secondary">{emp.role}</span></td>
                                <td className="text-muted">{new Date(emp.createdAt).toLocaleDateString()}</td>
                                <td>
                                    {emp.role !== 'ADMIN' && (
                                        <button onClick={() => handleDelete(emp.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const ShiftsManagement = () => {
    const [shifts, setShifts] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Form state
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        employeeId: '', shiftDate: '', startTime: '', endTime: '', notes: ''
    });

    const fetchData = async () => {
        try {
            const [shiftsRes, empRes] = await Promise.all([
                api.get('/admin/shifts'),
                api.get('/admin/employees')
            ]);
            setShifts(shiftsRes.data);
            setEmployees(empRes.data.filter(e => e.role === 'EMPLOYEE'));
        } catch (err) {
            toast.error("Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateShift = async (e) => {
        e.preventDefault();
        try {
            await api.post('/admin/shifts', formData);
            toast.success("Shift created successfully");
            setShowForm(false);
            setFormData({ employeeId: '', shiftDate: '', startTime: '', endTime: '', notes: '' });
            fetchData();
        } catch (err) {
            toast.error(err.response?.data?.error || "Error creating shift");
        }
    };

    const handleDeleteShift = async (id) => {
        if (!window.confirm("Delete this shift?")) return;
        try {
            await api.delete(`/admin/shifts/${id}`);
            toast.success("Shift deleted");
            fetchData();
        } catch (err) {
            toast.error("Failed to delete shift");
        }
    };
    
    const updateStatus = async (id, status) => {
        try {
            await api.put(`/admin/shifts/${id}/status?status=${status}`);
            toast.success(`Shift status changed to ${status}`);
            fetchData();
        } catch(err) {
            toast.error("Failed to update status");
        }
    }

    if (loading) return <div>Loading...</div>;

    return (
        <div className="modern-card">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="fw-bold mb-0">Manage Shifts</h4>
                <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
                    {showForm ? 'Cancel' : '+ Assign Shift'}
                </button>
            </div>

            {showForm && (
                <div className="p-4 bg-light rounded mb-4 border border-primary">
                    <h5 className="mb-3">Assign New Shift</h5>
                    <form onSubmit={handleCreateShift} className="row g-3">
                        <div className="col-md-4">
                            <label className="form-label text-muted fw-semibold">Employee</label>
                            <select className="form-select text-muted fw-semibold py-2" value={formData.employeeId} onChange={e => setFormData({...formData, employeeId: e.target.value})} required>
                                <option value="">Select Employee...</option>
                                {employees.map(emp => (
                                    <option key={emp.id} value={emp.id}>{emp.fullName}</option>
                                ))}
                            </select>
                        </div>
                        <div className="col-md-4">
                            <label className="form-label text-muted fw-semibold">Date</label>
                            <input type="date" className="form-control" value={formData.shiftDate} onChange={e => setFormData({...formData, shiftDate: e.target.value})} required />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label text-muted fw-semibold">Start Time</label>
                            <input type="time" className="form-control" value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} required />
                        </div>
                        <div className="col-md-2">
                            <label className="form-label text-muted fw-semibold">End Time</label>
                            <input type="time" className="form-control" value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} required />
                        </div>
                        <div className="col-md-12">
                            <label className="form-label text-muted fw-semibold">Notes (Optional)</label>
                            <input type="text" className="form-control" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} />
                        </div>
                        <div className="col-12 mt-3">
                            <button type="submit" className="btn btn-success fw-bold p-2 px-4 shadow-sm">Save Shift</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-light">
                        <tr>
                            <th>Employee</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {shifts.map(shift => (
                            <tr key={shift.id}>
                                <td className="fw-medium">{shift.employeeName}</td>
                                <td>{shift.shiftDate}</td>
                                <td>{shift.startTime} - {shift.endTime}</td>
                                <td>
                                    <span className={`status-badge status-${shift.status}`}>
                                        {shift.status}
                                    </span>
                                </td>
                                <td>
                                    {shift.status === 'UPCOMING' && (
                                        <div className="btn-group btn-group-sm rounded shadow-sm border" role="group">
                                            <button onClick={() => updateStatus(shift.id, 'COMPLETED')} className="btn btn-outline-success border-0 px-2 fw-semibold">Complete</button>
                                            <button onClick={() => updateStatus(shift.id, 'CANCELLED')} className="btn btn-light text-danger border-start border-end border-0 px-2 fw-semibold">Cancel</button>
                                            <button onClick={() => handleDeleteShift(shift.id)} className="btn btn-outline-danger border-0 px-2 fw-semibold">Delete</button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {shifts.length === 0 && (
                            <tr><td colSpan="5" className="text-center py-4">No shifts created yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const AdminDashboard = () => {
    return (
        <div>
            <h2 className="fw-bold mb-4">Admin Dashboard</h2>
            <Routes>
                <Route path="/" element={<EmployeesList />} />
                <Route path="/shifts" element={<ShiftsManagement />} />
            </Routes>
        </div>
    );
};

export default AdminDashboard;
