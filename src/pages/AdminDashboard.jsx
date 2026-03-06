import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { GraduationCap, LogOut, Users, Mail, ShieldCheck } from 'lucide-react';

const AdminDashboard = () => {
    const [users, setUsers] = useState([]);
    const [admin, setAdmin] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (!storedUser || storedUser.role !== 'ADMIN') {
            navigate('/login');
        } else {
            setAdmin(storedUser);
            fetchUsers();
        }
    }, [navigate]);

    const fetchUsers = async () => {
        try {
            const res = await axios.get('http://localhost:8080/api/users');
            setUsers(res.data);
        } catch (err) {
            console.error('Failed to fetch users');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <GraduationCap size={40} style={{ color: '#6366f1' }} />
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Admin Control</h1>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <span style={{ color: '#94a3b8' }}>Welcome, <strong style={{ color: 'white' }}>{admin?.username}</strong></span>
                    <button onClick={handleLogout} className="btn-primary" style={{ padding: '0.5rem 1rem', background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                        <LogOut size={18} /> Logout
                    </button>
                </div>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                <div className="glass-card" style={{ padding: '1.5rem' }}>
                    <Users size={24} style={{ color: '#6366f1', marginBottom: '0.5rem' }} />
                    <h4 style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Total Members</h4>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{users.length}</p>
                </div>
                {['STUDENT', 'FACULTY', 'ADMIN'].map(role => (
                    <div key={role} className="glass-card" style={{ padding: '1.5rem' }}>
                        <ShieldCheck size={24} style={{ color: role === 'ADMIN' ? '#f87171' : role === 'FACULTY' ? '#60a5fa' : '#4ade80', marginBottom: '0.5rem' }} />
                        <h4 style={{ color: '#94a3b8', fontSize: '0.875rem' }}>{role}s</h4>
                        <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{users.filter(u => u.role === role).length}</p>
                    </div>
                ))}
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Users size={20} /> Member Directory
                </h3>
                <div className="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Role</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td style={{ color: '#64748b' }}>#{user.id}</td>
                                    <td style={{ fontWeight: '500' }}>{user.username}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <span className={`role-badge role-${user.role.toLowerCase()}`}>
                                            {user.role}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
