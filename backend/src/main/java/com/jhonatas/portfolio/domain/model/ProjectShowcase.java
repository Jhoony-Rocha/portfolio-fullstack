package com.jhonatas.portfolio.domain.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import java.util.List;

/**
 * Representa um projeto de destaque no portfólio.
 * 
 * @author Jhonatas Rocha
 */
@Entity
@Table(name = "project_showcase")
@Data
public class ProjectShowcase {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    @Column(nullable = false)
    private String title;

    @Column(length = 1000)
    private String description;

    @Column(name = "image_url")
    private String heroImageUrl;

    @ElementCollection
    @CollectionTable(name = "project_technologies", joinColumns = @JoinColumn(name = "project_id"))
    @Column(name = "technology")
    private List<String> techStack;

    @Column(name = "live_demo_url")
    private String liveDemoUrl;

    @Column(name = "source_code_url")
    private String sourceCodeUrl;

    @Column(name = "completion_date")
    private LocalDate completionDate;

    @Column(name = "is_featured")
    @JsonProperty("isFeatured")
    private boolean isFeatured;
}
