package com.shopease.controller;

import com.shopease.dto.request.PaymentVerifyRequest;
import com.shopease.dto.response.ApiResponse;
import com.shopease.dto.response.PaymentResponse;
import com.shopease.service.PaymentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;

    @PostMapping("/create")
    public ResponseEntity<ApiResponse<PaymentResponse>> createPayment(@RequestBody Map<String, Long> request) {
        Long orderId = request.get("orderId");
        return ResponseEntity.ok(ApiResponse.success("Payment order created", paymentService.createPayment(orderId)));
    }

    @PostMapping("/verify")
    public ResponseEntity<ApiResponse<PaymentResponse>> verifyPayment(
            @Valid @RequestBody PaymentVerifyRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Payment verified", paymentService.verifyPayment(request)));
    }
}
