package com.imsit.academic.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "[groups]")
public class Group {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "наименование")  private String наименование;
    @Column(name = "курс")          private int    курс;
    @Column(name = "специальность") private String специальность;
    @Column(name = "куратор_id")    private int    кураторId;

    @JsonProperty("id")             public int    getId()              { return id; }
    @JsonProperty("наименование")   public String getНаименование()    { return наименование; }
    @JsonProperty("курс")           public int    getКурс()            { return курс; }
    @JsonProperty("специальность")  public String getСпециальность()   { return специальность; }
    @JsonProperty("кураторId")      public int    getКураторId()        { return кураторId; }
}
