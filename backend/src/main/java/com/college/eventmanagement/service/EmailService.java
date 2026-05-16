package com.college.eventmanagement.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Async
    public void sendAnnouncementEmail(List<String> recipients, String content) {
        if (recipients == null || recipients.isEmpty()) return;

        SimpleMailMessage message = new SimpleMailMessage();
        message.setFrom(fromEmail);
        message.setSubject("New Announcement from EventHub");
        message.setText("Hello,\n\nA new announcement has been posted on EventHub:\n\n" + content + "\n\nBest regards,\nThe EventHub Team");

        for (String email : recipients) {
            try {
                message.setTo(email);
                mailSender.send(message);
            } catch (Exception e) {
                System.err.println("Failed to send email to " + email + ": " + e.getMessage());
            }
        }
    }
}
