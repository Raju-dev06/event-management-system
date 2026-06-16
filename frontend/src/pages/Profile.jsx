import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { User, Mail, Shield, Calendar } from 'lucide-react';

const Profile = () => {
    const navigate = useNavigate();
    
    const userString = localStorage.getItem('currentUser');
    const user = userString ? JSON.parse(userString) : null;

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, []);

    if (!user) return null;

    const getRoleBadgeClass = (role) => {
        switch (role) {
            case 'ADMIN': return 'badge-admin';
            case 'ORGANIZER': return 'badge-organizer';
            default: return 'badge-student';
        }
    };

    return (
        <div className="page-layout">
            <Navbar />
            <div className="container">
                <div className="profile-container">
                    <div className="profile-card">
                        <div className="profile-avatar">
                            {user.name.charAt(0).toUpperCase()}
                        </div>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{user.name}</h1>
                        <span className={`badge ${getRoleBadgeClass(user.role)}`}>
                            {user.role}
                        </span>

                        <div className="profile-info-grid">
                            <div className="info-item">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Mail size={20} className="text-secondary" />
                                    <div>
                                        <div className="info-label">Email Address</div>
                                        <div className="info-value">{user.email}</div>
                                    </div>
                                </div>
                            </div>
                            <div className="info-item">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Shield size={20} className="text-secondary" />
                                    <div>
                                        <div className="info-label">Account Role</div>
                                        <div className="info-value">{user.role}</div>
                                    </div>
                                </div>
                            </div>
                            <div className="info-item">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <User size={20} className="text-secondary" />
                                    <div>
                                        <div className="info-label">User ID</div>
                                        <div className="info-value">{user.id}</div>
                                    </div>
                                </div>
                            </div>
                            <div className="info-item">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <Calendar size={20} className="text-secondary" />
                                    <div>
                                        <div className="info-label">Platform</div>
                                        <div className="info-value">EventHub Portal</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ marginTop: '40px', textAlign: 'center' }}>
                            <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto' }}>
                                Welcome to your EventHub profile. As a {user.role.toLowerCase()}, you have access to specific features designed to enhance your college event experience.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
