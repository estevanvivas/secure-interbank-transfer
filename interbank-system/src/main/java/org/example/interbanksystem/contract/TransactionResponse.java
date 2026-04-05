package org.example.interbanksystem.contract;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class TransactionResponse {
    private boolean success;
    private String transactionId;
    private double amount;
    private long timestamp;
}