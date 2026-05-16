package com.college.eventmanagement.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.Date;

@Data
@Document(collection = "announcements")
public class Announcement {
    @Id
    private String id;
    private String content;
    private Date createdAt;

    public Announcement() {
        this.createdAt = new Date();
    }
}
