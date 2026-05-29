package com.imsit.academic.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "grade_types")
public class GradeType {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "наименование")
    private String наименование;

    @JsonProperty("id")           public int    getId()           { return id; }
    @JsonProperty("наименование") public String getНаименование() { return наименование; }
}
