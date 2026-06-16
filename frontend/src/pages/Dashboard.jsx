import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlusCircle, Calendar, Bell, Send } from 'lucide-react';
import Navbar from '../components/Navbar';
import { getAnnouncements, createAnnouncement } from '../api/announcementApi';

const Dashboard = () => {
    const navigate = useNavigate();
    
    const userString = localStorage.getItem('currentUser');
    const user = userString ? JSON.parse(userString) : null;

    const [announcements, setAnnouncements] = useState([]);
    const [newAnnouncement, setNewAnnouncement] = useState('');
    const [loadingAnnouncements, setLoadingAnnouncements] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        fetchAnnouncements();
    }, []);

    const fetchAnnouncements = async () => {
        try {
            const data = await getAnnouncements();
            setAnnouncements(data);
        } catch (error) {
            console.error('Failed to fetch announcements:', error);
        } finally {
            setLoadingAnnouncements(false);
        }
    };

    const handlePostAnnouncement = async (e) => {
        e.preventDefault();
        if (!newAnnouncement.trim()) return;

        try {
            await createAnnouncement(newAnnouncement);
            setNewAnnouncement('');
            fetchAnnouncements(); // Refresh the list
        } catch (error) {
            alert('Failed to post announcement');
            console.error(error);
        }
    };

    return (
        <div className="page-layout">
            <Navbar />
            <div className="container dashboard-container">
                <main className="dashboard-content">
                    <div className="welcome-banner">
                        <div className="header-content">
                            <h1>Hello, {user.name.split(' ')[0]}!</h1>
                            <p>Your portal for all things college events. Stay updated and get involved.</p>
                        </div>
                    </div>

                    {/* ANNOUNCEMENTS SECTION */}
                    <div className="glass-panel" style={{ padding: '32px', marginBottom: '48px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <Bell size={24} style={{ color: 'var(--primary)' }} />
                                <h2 style={{ margin: 0, fontSize: '1.75rem' }}>Latest Updates</h2>
                            </div>
                            <span className="badge badge-organizer">System Feed</span>
                        </div>

                        {user?.role === 'ADMIN' && (
                            <form onSubmit={handlePostAnnouncement} style={{ display: 'flex', gap: '16px', marginBottom: '32px' }}>
                                <input
                                    type="text"
                                    className="form-input"
                                    value={newAnnouncement}
                                    onChange={(e) => setNewAnnouncement(e.target.value)}
                                    placeholder="Broadcast an update to all users..."
                                />
                                <button type="submit" className="btn-primary" style={{ minWidth: '140px' }}>
                                    <Send size={18} /> Post Update
                                </button>
                            </form>
                        )}

                        <div className="announcements-list" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {loadingAnnouncements ? (
                                <div style={{ textAlign: 'center', padding: '20px' }}>
                                    <p className="text-secondary">Loading feed...</p>
                                </div>
                            ) : announcements.length === 0 ? (
                                <div style={{ textAlign: 'center', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px' }}>
                                    <p className="text-secondary">No recent updates to display.</p>
                                </div>
                            ) : (
                                announcements.map((announcement) => (
                                    <div key={announcement.id} style={{ padding: '20px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '16px', border: '1px solid var(--card-border)', transition: 'all 0.2s ease' }}>
                                        <p style={{ margin: '0 0 10px 0', fontSize: '1.1rem', color: 'white' }}>{announcement.content}</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <Calendar size={14} className="text-muted" />
                                            <small className="text-muted">
                                                {new Date(announcement.createdAt).toLocaleString(undefined, { dateStyle: 'long', timeStyle: 'short' })}
                                            </small>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="dashboard-sections">
                        {/* Section 1: Create Event */}
                        {user?.role === 'ORGANIZER' && (
                            <div className="dashboard-card" onClick={() => navigate('/create-event')}>
                                <div className="card-icon">
                                    <PlusCircle size={32} />
                                </div>
                                <h3>Organize Event</h3>
                                <p>Ready to host something new? Create your event listing and start accepting registrations.</p>
                                <button className="btn-primary" style={{ marginTop: 'auto', width: '100%' }}>Get Started</button>
                            </div>
                        )}

                        {/* Section 2: Register for Event */}
                        <div className="dashboard-card" onClick={() => navigate('/events')}>
                            <div className="card-icon">
                                <Calendar size={32} />
                            </div>
                            <h3>Explore Events</h3>
                            <p>Discover workshops, seminars, and cultural fests happening across the campus.</p>
                            <button className="btn-secondary" style={{ marginTop: 'auto', width: '100%' }}>Browse All</button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
