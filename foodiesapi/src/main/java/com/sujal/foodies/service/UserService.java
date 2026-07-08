package com.sujal.foodies.service;

import com.sujal.foodies.io.UserRequest;
import com.sujal.foodies.io.UserResponse;

public interface UserService {
    UserResponse registerUser(UserRequest request);

    String findByUserId();
}
