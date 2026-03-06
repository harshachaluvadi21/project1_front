import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowRight } from 'lucide-react';

const Home = () => {
    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                <GraduationCap size={48} style={{ color: '#6366f1' }} />
                <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', letterSpacing: '-1px' }}>EduGate</h1>
            </div>

            <h2 style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: 1.2, marginBottom: '1.5rem', background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Simplified College Management
            </h2>

            <p style={{ fontSize: '1.25rem', color: '#94a3b8', marginBottom: '3rem', lineHeight: 1.6, maxWidth: '600px' }}>
                A clean, secure, and unified portal for students, faculty, and administrators to access academic resources and manage data.
            </p>

            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                <Link to="/register" className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                    Register <ArrowRight size={20} />
                </Link>
                <Link to="/login" className="btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)' }}>
                    Login
                </Link>
            </div>

            <footer style={{ marginTop: '5rem', color: '#475569', fontSize: '0.875rem' }}>
                © 2026 EduGate College Portal. All rights reserved.
            </footer>
        </div>
    );
};

export default Home;
