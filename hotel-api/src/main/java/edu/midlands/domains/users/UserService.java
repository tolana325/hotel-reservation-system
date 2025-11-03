package edu.midlands.domains.users;

public interface UserService {

  User createUser(User user);

  User findByEmail(String email);

}
