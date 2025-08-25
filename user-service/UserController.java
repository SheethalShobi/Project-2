package com.example.user;

import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/users")
public class UserController {
    @GetMapping
    public List<Map<String, String>> getUsers() {
        List<Map<String, String>> users = new ArrayList<>();
        users.add(Map.of("id", "1", "name", "Alice"));
        users.add(Map.of("id", "2", "name", "Bob"));
        return users;
    }
}
