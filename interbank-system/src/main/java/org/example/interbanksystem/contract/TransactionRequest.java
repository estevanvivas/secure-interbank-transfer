package org.example.interbanksystem.contract;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;

@Data
public class TransactionRequest {

    @NotNull(message = "Los datos de la transacción son obligatorios")
    @Valid
    private TransactionData transactionData;

    @NotBlank(message = "El hash es obligatorio")
    private String hash;

    @Data
    public static class TransactionData {

        @NotNull(message = "El monto de la transacción es obligatorio")
        @Positive(message = "El monto de la transacción debe ser mayor que 0")
        private Double transactionAmount;

        @NotBlank(message = "El número de cuenta de origen es obligatorio")
        private String sourceAccountNumber;

        @NotBlank(message = "El número de ruta de origen es obligatorio")
        private String sourceRoutingNumber;

        @NotBlank(message = "El número de cuenta de destino es obligatorio")
        private String targetAccountNumber;

        @NotBlank(message = "El número de ruta de destino es obligatorio")
        private String targetRoutingNumber;
    }
}
