import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="page-layout" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
            <div style={{ textAlign: 'center', padding: '40px', background: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-color)', maxWidth: '400px' }}>
                <AlertTriangle size={64} style={{ color: 'var(--primary-color)', marginBottom: '20px' }} />
                <h1 style={{ marginBottom: '10px' }}>404</h1>
                <h2 style={{ marginBottom: '20px' }}>Page Not Found</h2>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
                    The page you are looking for doesn't exist or has been moved.
                </p>
                <button onClick={() => navigate('/dashboard')} className="btn-primary" style={{ width: '100%' }}>
                    Back to Dashboard
                </button>
            </div>
        </div>
    );
};

export default NotFound;
