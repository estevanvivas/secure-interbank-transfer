package org.example.interbanksystem.common;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ErrorResponse {
    private String message;
    private Object details; // Puede ser un String, lista de campos, lo que sea
}