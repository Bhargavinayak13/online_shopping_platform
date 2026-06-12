package com.shopease.controller;

import com.shopease.dto.request.AddressRequest;
import com.shopease.dto.request.ChangePasswordRequest;
import com.shopease.dto.request.UpdateProfileRequest;
import com.shopease.dto.response.AddressResponse;
import com.shopease.dto.response.ApiResponse;
import com.shopease.dto.response.UserResponse;
import com.shopease.service.UserService;
import com.shopease.util.SecurityUtil;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final SecurityUtil securityUtil;

    @GetMapping("/profile")
    public ResponseEntity<ApiResponse<UserResponse>> getProfile() {
        return ResponseEntity.ok(ApiResponse.success(userService.getProfile(securityUtil.getCurrentUserId())));
    }

    @PutMapping("/profile")
    public ResponseEntity<ApiResponse<UserResponse>> updateProfile(@Valid @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Profile updated",
                userService.updateProfile(securityUtil.getCurrentUserId(), request)));
    }

    @PutMapping("/change-password")
    public ResponseEntity<ApiResponse<Void>> changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        userService.changePassword(securityUtil.getCurrentUserId(), request);
        return ResponseEntity.ok(ApiResponse.success("Password changed", null));
    }

    @GetMapping("/addresses")
    public ResponseEntity<ApiResponse<List<AddressResponse>>> getAddresses() {
        return ResponseEntity.ok(ApiResponse.success(userService.getAddresses(securityUtil.getCurrentUserId())));
    }

    @PostMapping("/addresses")
    public ResponseEntity<ApiResponse<AddressResponse>> addAddress(@Valid @RequestBody AddressRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Address added",
                userService.addAddress(securityUtil.getCurrentUserId(), request)));
    }

    @DeleteMapping("/addresses/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteAddress(@PathVariable Long id) {
        userService.deleteAddress(securityUtil.getCurrentUserId(), id);
        return ResponseEntity.ok(ApiResponse.success("Address deleted", null));
    }
}
