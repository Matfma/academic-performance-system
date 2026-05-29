package com.imsit.academic.model;

import jakarta.persistence.*;

@Entity
@Table(name = "user_roles")
public class UserRole {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "user_id")
    private int userId;

    @Column(name = "role_id")
    private int roleId;

    // Геттеры
    public int getId()     { return id; }
    public int getUserId() { return userId; }
    public int getRoleId() { return roleId; }

    // Сеттеры — были missing, добавлены
    public void setUserId(int userId) { this.userId = userId; }
    public void setRoleId(int roleId) { this.roleId = roleId; }
}
