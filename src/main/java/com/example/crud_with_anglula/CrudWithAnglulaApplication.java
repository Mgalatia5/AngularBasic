package com.example.crud_with_anglula;

import com.example.crud_with_anglula.model.role.Role;
import com.example.crud_with_anglula.model.role.RoleRepository;
import com.example.crud_with_anglula.model.user.User;
import com.example.crud_with_anglula.model.user.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Set;

@SpringBootApplication
public class CrudWithAnglulaApplication {

	public static void main(String[] args) {
		SpringApplication.run(CrudWithAnglulaApplication.class, args);
	}


//    @Bean
//    CommandLineRunner run(RoleRepository roleRepo, UserRepository userRepo, BCryptPasswordEncoder encoder) {
//        return args -> {
//            if (roleRepo.findByName("ROLE_ADMIN").isEmpty()) {
//                roleRepo.save(new Role("ROLE_ADMIN"));
//            }
//            if (roleRepo.findByName("ROLE_USER").isEmpty()) {
//                roleRepo.save(new Role("ROLE_USER"));
//            }
//
//            if (userRepo.findByUsername("admin").isEmpty()) {
//                User admin = new User();
//                admin.setName("Amos Admin");
//                admin.setPhone("25587980989");
//                admin.setUsername("admin@gmail.com");
//                admin.setEmail("admin@gmail.com");
//                admin.setPassword(encoder.encode("admin123"));
//                admin.setRoles(Set.of(roleRepo.findByName("ROLE_ADMIN").get(), roleRepo.findByName("ROLE_USER").get()));
//                userRepo.save(admin);
//            }
//
//            if (userRepo.findByUsername("user").isEmpty()) {
//                User user = new User();
//                user.setName("Amos User");
//                user.setPhone("25578687656");
//                user.setUsername("user@gmail.com");
//                user.setEmail("user@gmail.com");
//                user.setPassword(encoder.encode("user123"));
//                user.setRoles(Set.of(roleRepo.findByName("ROLE_USER").get()));
//                userRepo.save(user);
//            }
//        };
//    }

}
