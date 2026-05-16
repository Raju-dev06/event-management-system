package com.college.eventmanagement.controller;

import com.college.eventmanagement.model.Announcement;
import com.college.eventmanagement.repository.AnnouncementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/announcements")
public class AnnouncementController {

    @Autowired
    private AnnouncementRepository announcementRepository;

    @Autowired
    private com.college.eventmanagement.repository.UserRepository userRepository;

    @Autowired
    private com.college.eventmanagement.service.EmailService emailService;

    @GetMapping
    public ResponseEntity<List<Announcement>> getAnnouncements() {
        return ResponseEntity.ok(announcementRepository.findAllByOrderByCreatedAtDesc());
    }

    @PostMapping
    public ResponseEntity<Announcement> createAnnouncement(@RequestBody Announcement request) {
        Announcement announcement = new Announcement();
        announcement.setContent(request.getContent());
        Announcement saved = announcementRepository.save(announcement);

        // Fetch all user emails and send notifications
        List<String> userEmails = userRepository.findAll().stream()
                .map(com.college.eventmanagement.model.User::getEmail)
                .toList();
        
        emailService.sendAnnouncementEmail(userEmails, saved.getContent());

        return ResponseEntity.ok(saved);
    }
}
