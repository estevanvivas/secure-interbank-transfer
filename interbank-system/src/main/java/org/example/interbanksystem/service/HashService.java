package org.example.interbanksystem.service;

import lombok.SneakyThrows;
import org.example.interbanksystem.contract.TransactionRequest;
import org.example.interbanksystem.exception.HashException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import java.nio.charset.StandardCharsets;
import java.security.InvalidKeyException;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.*;

@Service
public class HashService {

    @Value("${interbank.hash-secret}")
    private String hashSecret;

    private String buildCanonicalString(TransactionRequest.TransactionData data) {
        List<String> fields = new ArrayList<>();
        fields.add("sourceAccountNumber=" + data.getSourceAccountNumber());
        fields.add("sourceRoutingNumber=" + data.getSourceRoutingNumber());
        fields.add("targetAccountNumber=" + data.getTargetAccountNumber());
        fields.add("targetRoutingNumber=" + data.getTargetRoutingNumber());
        fields.add("transactionAmount=" + String.format(Locale.US, "%.2f", data.getTransactionAmount()));

        Collections.sort(fields);
        return String.join("&", fields);
    }

    public boolean isValid(TransactionRequest request) {
        try {
            String canonical = buildCanonicalString(request.getTransactionData());

            Mac mac = Mac.getInstance("HmacSHA256");
            SecretKeySpec keySpec = new SecretKeySpec(
                    hashSecret.getBytes(StandardCharsets.UTF_8),
                    "HmacSHA256"
            );
            mac.init(keySpec);
            byte[] hash = mac.doFinal(canonical.getBytes(StandardCharsets.UTF_8));

            String expectedHash = HexFormat.of().formatHex(hash);
            return MessageDigest.isEqual(
                    expectedHash.getBytes(),
                    request.getHash().getBytes()
            );
        } catch (NoSuchAlgorithmException | InvalidKeyException e) {
            throw new HashException("Error al procesar la firma HMAC de la transacción", e);
        }
    }
}
