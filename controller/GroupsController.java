package com.imsit.academic.controller;

import com.imsit.academic.model.Group;
import com.imsit.academic.repository.GroupRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/groups")
@CrossOrigin(origins = "*")
public class GroupsController {

    @Autowired
    private GroupRepository groupRepository;

    @GetMapping
    public List<Group> getAll() {
        return groupRepository.findAll();
    }
}