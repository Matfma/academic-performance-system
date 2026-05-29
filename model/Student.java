package com.imsit.academic.model;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonProperty;

@Entity
@Table(name = "students")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name = "фамилия")        private String фамилия;
    @Column(name = "имя")            private String имя;
    @Column(name = "отчество")       private String отчество;
    @Column(name = "group_id")       private int    groupId;
    @Column(name = "статус")         private String статус;
    @Column(name = "дата_зачисления") private String датаЗачисления;

    // Jackson читает геттеры — называем их понятно для фронтенда
    @JsonProperty("id")             public int    getId()             { return id; }
    @JsonProperty("фамилия")        public String getФамилия()        { return фамилия; }
    @JsonProperty("имя")            public String getИмя()            { return имя; }
    @JsonProperty("отчество")       public String getОтчество()       { return отчество; }
    @JsonProperty("groupId")        public int    getGroupId()         { return groupId; }
    @JsonProperty("статус")         public String getСтатус()         { return статус; }
    @JsonProperty("датаЗачисления") public String getДатаЗачисления() { return датаЗачисления; }

    // Сеттеры
    public void setФамилия(String v)        { this.фамилия = v; }
    public void setИмя(String v)            { this.имя = v; }
    public void setGroupId(int v)           { this.groupId = v; }
    public void setСтатус(String v)         { this.статус = v; }
}
