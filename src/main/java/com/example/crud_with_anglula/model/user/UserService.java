package com.example.crud_with_anglula.model.user;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {
    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    String createUser(User user) {
        try{
            userRepository.save(user);
            return "User Created";
        } catch (Exception e) {
            return e.getMessage();
        }
    }

    List<User> findAll() {
        return userRepository.findAll();
    }

    User findById(long id) {
        return userRepository.findById(id).orElse(null);
    }

    String deleteById(long id) {
        try{
            userRepository.deleteById(id);
            return "User Deleted Successfully";
        } catch (Exception e) {
            return e.getMessage();
        }
    }
}
