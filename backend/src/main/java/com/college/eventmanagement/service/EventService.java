package com.college.eventmanagement.service;

import com.college.eventmanagement.exception.DuplicateResourceException;
import com.college.eventmanagement.exception.ResourceNotFoundException;
import com.college.eventmanagement.model.Event;
import com.college.eventmanagement.repository.EventRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class EventService {

    private final EventRepository eventRepository;

    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    public Page<Event> getUpcomingEvents(String search, Pageable pageable) {
        if (search != null && !search.trim().isEmpty()) {
            return eventRepository.findUpcomingEventsWithSearch(LocalDateTime.now(), search, pageable);
        }
        return eventRepository.findByDateAfter(LocalDateTime.now(), pageable);
    }

    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    public Event createEvent(Event event) {
        return eventRepository.save(event);
    }

    public Event registerForEvent(String eventId, String userEmail) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + eventId));

        if (event.getAttendees().contains(userEmail)) {
            throw new DuplicateResourceException("You are already registered for this event");
        }

        event.getAttendees().add(userEmail);
        return eventRepository.save(event);
    }
}
