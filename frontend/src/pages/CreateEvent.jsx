import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createEvent } from '../api/eventApi';
import Navbar from '../components/Navbar';
import { PlusCircle, Calendar, MapPin, AlignLeft, Image, Link } from 'lucide-react';

const CreateEvent = () => {
    const navigate = useNavigate();
    const [eventData, setEventData] = useState({
        title: '',
        date: '',
        location: '',
        description: '',
        googleFormLink: '',
        posterPhoto: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setEventData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await createEvent(eventData);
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
                                    name="title"
                                    className="form-input"
                                    style={{ paddingLeft: '48px' }}
                                    placeholder="Enter event name"
                                    value={eventData.title}
                                    onChange={handleChange}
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
                                        name="date"
                                        className="form-input"
                                        style={{ paddingLeft: '48px' }}
                                        value={eventData.date}
                                        onChange={handleChange}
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
                                        name="location"
                                        className="form-input"
                                        style={{ paddingLeft: '48px' }}
                                        placeholder="Venue name or room number"
                                        value={eventData.location}
                                        onChange={handleChange}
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
                                    name="description"
                                    className="form-input"
                                    style={{ paddingLeft: '48px', minHeight: '120px' }}
                                    placeholder="Describe what your event is about..."
                                    value={eventData.description}
                                    onChange={handleChange}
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
                                    name="posterPhoto"
                                    className="form-input"
                                    style={{ paddingLeft: '48px' }}
                                    placeholder="Link to an image poster (optional)"
                                    value={eventData.posterPhoto}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="form-group" style={{ marginBottom: '40px' }}>
                            <label>Google Form Registration Link</label>
                            <div style={{ position: 'relative' }}>
                                <Link size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                                <input
                                    type="url"
                                    name="googleFormLink"
                                    className="form-input"
                                    style={{ paddingLeft: '48px' }}
                                    placeholder="External registration link (optional)"
                                    value={eventData.googleFormLink}
                                    onChange={handleChange}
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
