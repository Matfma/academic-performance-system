package com.imsit.academic.controller;

import com.imsit.academic.model.User;
import com.imsit.academic.model.UserRole;
import com.imsit.academic.repository.UserRepository;
import com.imsit.academic.repository.UserRoleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired private UserRepository     userRepository;
    @Autowired private UserRoleRepository userRoleRepository;

    // POST /api/auth/login — вход
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> req) {
        String email    = req.get("email");
        String password = req.get("password");

        User user = userRepository.findByEmail(email);
        if (user == null)
            return ResponseEntity.status(401).body(Map.of("error", "Пользователь не найден"));
        if (!user.getПарольХеш().equals(password))
            return ResponseEntity.status(401).body(Map.of("error", "Неверный пароль"));
        if (!user.isСтатусАктивности())
            return ResponseEntity.status(403).body(Map.of("error", "Учётная запись заблокирована"));

        String role = userRoleRepository.findRoleByUserId(user.getId());

        Map<String, Object> resp = new HashMap<>();
        resp.put("userId",  user.getId());
        resp.put("фамилия", user.getФамилия());
        resp.put("имя",     user.getИмя());
        resp.put("email",   user.getEmail());
        resp.put("role",    role);

        return ResponseEntity.ok(resp);
    }

    // POST /api/auth/register — регистрация по коду доступа
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> req) {
        String email  = req.get("email");
        String pass   = req.get("password");
        String fam    = req.get("фамилия");
        String name   = req.get("имя");
        String code   = req.get("код");

        // Определяем роль по коду
        Map<String, Integer> codes = Map.of("TEACH2024", 2, "KURAT2024", 3);
        if (!codes.containsKey(code))
            return ResponseEntity.status(400).body(Map.of("error", "Неверный код доступа"));

        // Проверяем что email не занят
        if (userRepository.findByEmail(email) != null)
            return ResponseEntity.status(400).body(Map.of("error", "Email уже зарегистрирован"));

        // Создаём пользователя
        User user = new User();
        user.setФамилия(fam);
        user.setИмя(name);
        user.setEmail(email);
        user.setПарольХеш(pass);
        user.setСтатусАктивности(true);
        User saved = userRepository.save(user);

        // Назначаем роль
        UserRole ur = new UserRole();
        ur.setUserId(saved.getId());
        ur.setRoleId(codes.get(code));
        userRoleRepository.save(ur);

        return ResponseEntity.ok(Map.of("message", "Регистрация успешна"));
    }
}
