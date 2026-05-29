package com.imsit.academic.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "disciplines")
public class Discipline {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "наименование")    private String наименование;
    @Column(name = "семестр")         private int    семестр;
    @Column(name = "количество_часов") private int   количествоЧасов;

    @JsonProperty("id")                 public int    getId()                { return id; }
    @JsonProperty("наименование")       public String getНаименование()      { return наименование; }
    @JsonProperty("семестр")            public int    getSemestr()            { return семестр; }
    @JsonProperty("количествоЧасов")    public int    getКоличествоЧасов()   { return количествоЧасов; }
}
