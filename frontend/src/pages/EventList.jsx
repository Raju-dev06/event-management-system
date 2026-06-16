import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Clock, CheckCircle } from 'lucide-react';
import { getEvents, registerForEvent } from '../api/eventApi';
import Navbar from '../components/Navbar';

const EventList = () => {
    const navigate = useNavigate();
    
    const userString = localStorage.getItem('currentUser');
    const user = userString ? JSON.parse(userString) : null;

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }

        const delayDebounceFn = setTimeout(() => {
            fetchEvents();
        }, 300);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm, currentPage]);

    const fetchEvents = async () => {
        setLoading(true);
        try {
            const data = await getEvents(currentPage, 6, searchTerm);
            setEvents(data.content);
            setTotalPages(data.totalPages);
        } catch (error) {
            console.error('Failed to fetch events:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = (googleFormLink) => {
        if (googleFormLink) {
            if (googleFormLink.startsWith('http')) {
                window.open(googleFormLink, '_blank');
            } else {
                window.open(`https://${googleFormLink}`, '_blank');
            }
        } else {
            alert('Registration link is not available for this event.');
        }
    };

    return (
        <div className="page-layout">
            <Navbar />
            <div className="page-header">
                <div className="container header-content">
                    <h1>Upcoming Events</h1>
                    <p>Discover and register for the latest seminars, workshops, and competitions on campus.</p>
                </div>
            </div>

            <div className="container">
                <div className="search-bar" style={{ marginBottom: '48px', display: 'flex', gap: '16px' }}>
                    <div style={{ position: 'relative', flex: 1 }}>
                        <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
                        <input
                            type="text"
                            placeholder="Search by event title or location..."
                            className="form-input"
                            style={{ paddingLeft: '48px' }}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <div style={{ textAlign: 'center', padding: '100px 0' }}>
                        <p className="text-secondary" style={{ marginTop: '20px' }}>Fetching amazing events...</p>
                    </div>
                ) : events.length === 0 ? (
                    <div className="glass-panel" style={{ textAlign: 'center', padding: '100px 0' }}>
                        <Calendar size={64} className="text-muted" style={{ marginBottom: '20px' }} />
                        <h3>No events found</h3>
                        <p className="text-secondary">Try adjusting your search or check back later.</p>
                    </div>
                ) : (
                    <div className="events-grid">
                        {events.map((event) => (
                            <div key={event.id} className="event-card">
                                <img
                                    src={event.posterPhoto || 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&q=80&w=600'}
                                    alt={event.title}
                                    className="event-image"
                                />
                                <div className="event-content">
                                    <span className="event-badge">Upcoming</span>
                                    <h3 className="event-title">{event.title}</h3>
                                    <div className="event-details" style={{ marginBottom: '24px' }}>
                                        <div className="event-info">
                                            <Calendar size={16} />
                                            <span>{new Date(event.date).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
                                        </div>
                                        <div className="event-info">
                                            <Clock size={16} />
                                            <span>{new Date(event.date).toLocaleTimeString(undefined, { timeStyle: 'short' })}</span>
                                        </div>
                                        <div className="event-info">
                                            <MapPin size={16} />
                                            <span>{event.location}</span>
                                        </div>
                                    </div>

                                    {user?.role !== 'ORGANIZER' && user?.role !== 'ADMIN' && (
                                        <div style={{ marginTop: 'auto' }}>
                                            <button
                                                onClick={() => handleRegister(event.googleFormLink)}
                                                className="btn-primary"
                                                style={{ width: '100%' }}
                                            >
                                                Register Now
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="pagination" style={{ marginTop: '60px', display: 'flex', justifyContent: 'center', gap: '12px' }}>
                        <button
                            disabled={currentPage === 0}
                            onClick={() => setCurrentPage(prev => prev - 1)}
                            className="btn-secondary"
                        >
                            Previous
                        </button>
                        <span style={{ display: 'flex', alignItems: 'center', fontWeight: '600', padding: '0 20px' }}>
                            Page {currentPage + 1} of {totalPages}
                        </span>
                        <button
                            disabled={currentPage === totalPages - 1}
                            onClick={() => setCurrentPage(prev => prev + 1)}
                            className="btn-secondary"
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventList;
