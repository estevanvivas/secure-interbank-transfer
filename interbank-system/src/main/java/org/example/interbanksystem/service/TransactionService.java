package org.example.interbanksystem.service;

import lombok.RequiredArgsConstructor;
import org.example.interbanksystem.contract.TransactionRequest;
import org.example.interbanksystem.contract.TransactionResponse;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class TransactionService {

    private final HashService hashService;

    public TransactionResponse process(TransactionRequest request) {
        String transactionId = UUID.randomUUID().toString();

        if (!hashService.isValid(request)) {
            return buildFailureResponse(request, transactionId);
        }

        return buildSuccessResponse(request, transactionId);
    }

    private TransactionResponse buildFailureResponse(TransactionRequest request, String transactionId) {
        return new TransactionResponse(
                false,
                transactionId,
                request.getTransactionData().getTransactionAmount(),
                getCurrentTimestamp()
        );
    }

    private TransactionResponse buildSuccessResponse(TransactionRequest request, String transactionId) {
        return new TransactionResponse(
                true,
                transactionId,
                request.getTransactionData().getTransactionAmount(),
                getCurrentTimestamp()
        );
    }

    private long getCurrentTimestamp() {
        return Instant.now().getEpochSecond();
    }
}