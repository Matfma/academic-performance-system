package com.imsit.academic.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "фамилия")    private String  фамилия;
    @Column(name = "имя")        private String  имя;
    @Column(name = "отчество")   private String  отчество;
    @Column(name = "email", unique = true) private String email;
    @Column(name = "пароль_хеш") private String  парольХеш;
    @Column(name = "статус_активности") private boolean статусАктивности = true;

    public int     getId()                   { return id; }
    public String  getФамилия()              { return фамилия; }
    public String  getИмя()                  { return имя; }
    public String  getEmail()                { return email; }
    public String  getПарольХеш()            { return парольХеш; }
    public boolean isСтатусАктивности()     { return статусАктивности; }

    public void setФамилия(String v)         { this.фамилия = v; }
    public void setИмя(String v)             { this.имя = v; }
    public void setEmail(String v)           { this.email = v; }
    public void setПарольХеш(String v)       { this.парольХеш = v; }
    public void setСтатусАктивности(boolean v){ this.статусАктивности = v; }
}
