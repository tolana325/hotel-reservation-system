package edu.midlands.security;

public interface AuthService {

  AuthToken login(Credential credentials);
}
