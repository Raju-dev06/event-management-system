package com.college.eventmanagement.repository;

import com.college.eventmanagement.model.Event;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import java.time.LocalDateTime;
import java.util.List;

public interface EventRepository extends MongoRepository<Event, String> {

    @Query("{ 'date': { $gt: ?0 }, $or: [ { 'title': { $regex: ?1, $options: 'i' } }, { 'location': { $regex: ?1, $options: 'i' } } ] }")
    Page<Event> findUpcomingEventsWithSearch(LocalDateTime date, String search, Pageable pageable);

    Page<Event> findByDateAfter(LocalDateTime date, Pageable pageable);
}
