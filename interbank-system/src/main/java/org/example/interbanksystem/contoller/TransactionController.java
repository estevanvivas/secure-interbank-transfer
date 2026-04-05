package org.example.interbanksystem.contoller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.example.interbanksystem.contract.TransactionRequest;
import org.example.interbanksystem.contract.TransactionResponse;
import org.example.interbanksystem.service.TransactionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/transactions")
@RequiredArgsConstructor
public class TransactionController {

    private final TransactionService transactionService;

    @PostMapping
    public ResponseEntity<TransactionResponse> create(
            @RequestBody @Valid TransactionRequest request
    ) {
        TransactionResponse response = transactionService.process(request);
        return ResponseEntity.ok(response);
    }
}