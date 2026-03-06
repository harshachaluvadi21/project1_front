import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, LogOut, BookOpen, Clock, Award } from 'lucide-react';

const UserDashboard = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (!storedUser) {
            navigate('/login');
        } else {
            setUser(storedUser);
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto', minHeight: '100vh' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <GraduationCap size={40} style={{ color: '#6366f1' }} />
                    <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>College Portal</h1>
                </div>
                <button onClick={handleLogout} className="btn-primary" style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', color: 'white' }}>
                    <LogOut size={18} /> Logout
                </button>
            </header>

            <main>
                <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', marginBottom: '3rem' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Welcome, {user?.username}!</h2>
                    <p style={{ color: '#94a3b8', fontSize: '1.1rem' }}>
                        You are logged in as a <span style={{ color: '#6366f1', fontWeight: 'bold' }}>{user?.role}</span>.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', marginTop: '3rem' }}>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ width: '50px', height: '50px', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto 0.5rem' }}>
                                <BookOpen size={24} style={{ color: '#6366f1' }} />
                            </div>
                            <p style={{ fontSize: '0.875rem' }}>Courses</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ width: '50px', height: '50px', background: 'rgba(147, 51, 234, 0.1)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto 0.5rem' }}>
                                <Clock size={24} style={{ color: '#9333ea' }} />
                            </div>
                            <p style={{ fontSize: '0.875rem' }}>Schedule</p>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ width: '50px', height: '50px', background: 'rgba(34, 197, 94, 0.1)', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto 0.5rem' }}>
                                <Award size={24} style={{ color: '#4ade80' }} />
                            </div>
                            <p style={{ fontSize: '0.875rem' }}>Grades</p>
                        </div>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                    <div className="glass-card" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Important Notices</h3>
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1rem' }}>- Mid-semester examinations start from next Monday.</p>
                        <p style={{ color: '#94a3b8', fontSize: '0.9rem' }}>- Library hours extended until 10 PM for finals week.</p>
                    </div>
                    <div className="glass-card" style={{ padding: '2rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Quick Actions</h3>
                        <button className="btn-primary" style={{ width: '100%', marginBottom: '1rem' }}>View Profile</button>
                        <button className="btn-primary" style={{ width: '100%', background: 'rgba(255,255,255,0.05)' }}>Contact Helpdesk</button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default UserDashboard;
