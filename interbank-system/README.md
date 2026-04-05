# Interbank System

Servicio de procesamiento de transferencias interbancarias desarrollado en Java 21 con Spring Boot. Recibe transacciones desde el sistema principal, verifica su integridad mediante HMAC-SHA256 y las procesa únicamente si la firma es válida.

---

## Requisitos

- Java 21+
> El proyecto incluye Maven Wrapper (`mvnw`), por lo que no es necesario tener Maven instalado globalmente.

---

## Instalación y ejecución

```bash
# Linux / macOS
./mvnw spring-boot:run

# Windows
./mvnw.cmd spring-boot:run
```

## Variables de entorno

Configura las siguientes propiedades en `src/main/resources/application.properties`:

```properties
server.port=8080
interbank.hash-secret=change-this-secret-in-production
```

| Propiedad               | Descripción                                                          |
|-------------------------|----------------------------------------------------------------------|
| `server.port`           | Puerto en el que corre el servidor                                   |
| `interbank.hash-secret` | Secreto compartido con Nova Bank para verificar la firma HMAC-SHA256 |

> El secreto debe coincidir exactamente con el configurado en `INTERBANK_HASH_SECRET` del sistema principal.

---

## Estructura del proyecto

```
src/main/java/org/example/interbanksystem/
│
├── InterbankSystemApplication.java       # Punto de entrada de la aplicación Spring Boot
│
├── common/
│   └── ErrorResponse.java                # Estructura genérica para respuestas de error
│
├── controller/
│   └── TransactionController.java        # Expone el endpoint POST /transactions
│
├── contract/
│   ├── TransactionRequest.java           # Estructura del mensaje entrante con validaciones
│   └── TransactionResponse.java          # Respuesta con resultado, id y timestamp
│
├── exception/
│   ├── GlobalExceptionHandler.java       # Intercepta errores y los transforma en respuestas HTTP
│   └── HashException.java                # Error lanzado cuando falla el procesamiento HMAC
│
└── service/
    ├── HashService.java                  # Reconstruye y verifica la firma HMAC-SHA256
    └── TransactionService.java           # Coordina la verificación y procesamiento de la transacción

src/main/resources/
└── application.properties                # Configuración del servidor y secreto HMAC
```

---

## Endpoints

| Método | Endpoint        | Descripción                              |
|--------|-----------------|------------------------------------------|
| POST   | `/transactions` | Recibir y procesar una transferencia     |

**Body:**
```json
{
  "transactionData": {
    "transactionAmount": 1000000.00,
    "sourceAccountNumber": "123456789",
    "sourceRoutingNumber": "NOVA-ROUTING",
    "targetAccountNumber": "987654321",
    "targetRoutingNumber": "BBVA-ROUTING"
  },
  "hash": "a3f1c2..."
}
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "transactionId": "9bb6eb0f-0d2b-4aa5-80a1-fbbb19f0c5b1",
  "timestamp": 1743782513
}
```

**Respuesta con firma inválida:**
```json
{
  "success": false,
  "transactionId": "9bb6eb0f-0d2b-4aa5-80a1-fbbb19f0c5b1",
  "timestamp": 1743782513
}
```

> El endpoint siempre responde con `200 OK`, salvo en caso de error interno o de validación de la solicitud. Una transacción rechazada no es un error del sistema sino un resultado de negocio válido, expresado a través del campo `success`.

---

## Verificación de integridad

Antes de procesar cualquier transacción, el sistema reconstruye de forma independiente la firma HMAC-SHA256 y la compara con la recibida. Si no coinciden, la transacción es rechazada.

La firma se genera a partir de una **canonical string** construida con los campos del mensaje en pares `clave=valor`, ordenados alfabéticamente y concatenados con `&`:

```
sourceAccountNumber=123456789&sourceRoutingNumber=NOVA-ROUTING&targetAccountNumber=987654321&targetRoutingNumber=BBVA-ROUTING&transactionAmount=1000000.00
```

> El monto siempre debe expresarse con punto como separador decimal y exactamente dos cifras decimales. Cualquier desviación de este formato producirá una firma diferente aunque el mensaje no haya sido alterado.