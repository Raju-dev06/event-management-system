import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEvent } from '../api/eventApi';
import Navbar from '../components/Navbar';
import { PlusCircle, Calendar, MapPin, AlignLeft, Image, Link } from 'lucide-react';

const CreateEvent = () => {
    const navigate = useNavigate();
    
    const userString = localStorage.getItem('currentUser');
    const user = userString ? JSON.parse(userString) : null;

    useEffect(() => {
        if (!user || user.role !== 'ORGANIZER') {
            navigate('/dashboard');
        }
    }, []);

    const [title, setTitle] = useState('');
    const [date, setDate] = useState('');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [googleFormLink, setGoogleFormLink] = useState('');
    const [posterPhoto, setPosterPhoto] = useState('');
    
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createEvent({
                title: title,
                date: date,
                location: location,
                description: description,
                googleFormLink: googleFormLink,
                posterPhoto: posterPhoto
            });
            alert('Event created successfully!');
            navigate('/dashboard');
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to create event');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="page-layout">
            <Navbar />
            <div className="page-header">
                <div className="container header-content">
                    <h1>Host an Event</h1>
                    <p>Fill in the details below to publish your event to the college community.</p>
                </div>
            </div>

            <div className="container" style={{ paddingBottom: '80px' }}>
                <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '48px' }}>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Event Title</label>
                            <div style={{ position: 'relative' }}>
                                <PlusCircle size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="text"
                                    className="form-input"
                                    style={{ paddingLeft: '48px' }}
                                    placeholder="Enter event name"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                            <div className="form-group">
                                <label>Date & Time</label>
                                <div style={{ position: 'relative' }}>
                                    <Calendar size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                    <input
                                        type="datetime-local"
                                        className="form-input"
                                        style={{ paddingLeft: '48px' }}
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Location</label>
                                <div style={{ position: 'relative' }}>
                                    <MapPin size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                    <input
                                        type="text"
                                        className="form-input"
                                        style={{ paddingLeft: '48px' }}
                                        placeholder="Venue name or room number"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Description</label>
                            <div style={{ position: 'relative' }}>
                                <AlignLeft size={20} style={{ position: 'absolute', left: '16px', top: '16px', color: 'var(--text-muted)' }} />
                                <textarea
                                    className="form-input"
                                    style={{ paddingLeft: '48px', minHeight: '120px' }}
                                    placeholder="Describe what your event is about..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Poster Image URL</label>
                            <div style={{ position: 'relative' }}>
                                <Image size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="url"
                                    className="form-input"
                                    style={{ paddingLeft: '48px' }}
                                    placeholder="Link to an image poster (optional)"
                                    value={posterPhoto}
                                    onChange={(e) => setPosterPhoto(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="form-group" style={{ marginBottom: '40px' }}>
                            <label>Google Form Registration Link</label>
                            <div style={{ position: 'relative' }}>
                                <Link size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="url"
                                    className="form-input"
                                    style={{ paddingLeft: '48px' }}
                                    placeholder="External registration link (optional)"
                                    value={googleFormLink}
                                    onChange={(e) => setGoogleFormLink(e.target.value)}
                                />
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '16px' }}>
                            <button type="button" onClick={() => navigate('/dashboard')} className="btn-secondary" style={{ flex: 1 }}>
                                Cancel
                            </button>
                            <button type="submit" className="btn-primary" style={{ flex: 2 }} disabled={loading}>
                                {loading ? 'Creating...' : 'Publish Event'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateEvent;
