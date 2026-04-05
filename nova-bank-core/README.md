# Nova Bank Core

API REST del sistema bancario ficticio **Nova Bank**, desarrollada en Node.js con TypeScript. Gestiona autenticación de dos factores y transferencias interbancarias con verificación de integridad mediante HMAC-SHA256.

---

## Requisitos

- Node.js 18+
- npm 9+

---

## Instalación

```bash
npm install
```

## Variables de entorno

Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=3000
NODE_ENV=development

JWT_SECRET=change-this-secret-in-production
JWT_EXP_SEC=3600

OTP_TTL_SECONDS=300

INTERBANK_URL=http://localhost:8080
BANK_ROUTING=your-bank-routing-number
INTERBANK_HASH_SECRET=change-this-secret-in-production
```

| Variable                | Descripción                                               | Default       |
|-------------------------|-----------------------------------------------------------|---------------|
| `PORT`                  | Puerto en el que corre el servidor                        | `3000`        |
| `NODE_ENV`              | Entorno de ejecución                                      | `development` |
| `JWT_SECRET`            | Secreto para firmar los JWT (mínimo 32 caracteres)        | —             |
| `JWT_EXP_SEC`           | Tiempo de vida del JWT en segundos                        | `3600`        |
| `OTP_TTL_SECONDS`       | Tiempo de vida del código OTP en segundos                 | `300`         |
| `INTERBANK_URL`         | URL base del sistema interbancario                        | —             |
| `BANK_ROUTING`          | Número de routing del banco Nova                          | —             |
| `INTERBANK_HASH_SECRET` | Secreto compartido con el sistema interbancario para HMAC | —             |

## Ejecución

```bash
# Desarrollo
npm run dev

# Producción
npm run build
npm start
```

---

## Estructura del proyecto

```
src/
├── app.ts                        # Configuración de Express y registro de rutas
├── server.ts                     # Punto de entrada, levanta el servidor HTTP
├── express.d.ts                  # Extiende el tipo Request para incluir el usuario autenticado
│
├── config/
│   └── env.ts                    # Valida y exporta las variables de entorno con Zod
│
├── modules/
│   ├── auth/
│   │   ├── contracts/
│   │   │   ├── login.input.ts                # Esquema de validación para credenciales
│   │   │   ├── authenticated.view.ts         # Respuesta con el JWT emitido
│   │   │   └── login-otp-required.view.ts    # Respuesta cuando se requiere OTP
│   │   └── services/
│   │       ├── auth.service.ts               # Orquesta el flujo de login y verificación OTP
│   │       ├── bcrypt-password-hasher.ts     # Encapsula el hashing y comparación de contraseñas
│   │       └── token.service.ts              # Firma y verifica JWT con HMAC-SHA256
│   │
│   ├── users/
│   │   ├── contracts/
│   │   │   ├── create-user.input.ts          # Esquema de validación para registro
│   │   │   └── user-summary.view.ts          # Respuesta pública del usuario sin datos sensibles
│   │   └── mappers/
│   │       └── user-summary.mapper.ts        # Transforma la entidad usuario al view de respuesta
│   │
│   ├── otp/
│   │   ├── contracts/
│   │   │   └── verify-otp.input.ts           # Esquema de validación para verificación OTP
│   │   ├── otp-challenge.entity.ts           # Define la entidad OTP con código, email y expiración
│   │   ├── otp.repository.ts                 # Repositorio en memoria, un OTP activo por usuario
│   │   └── otp.service.ts                    # Genera, invalida y verifica códigos OTP
│   │
│   ├── notifications/
│   │   ├── contracts/
│   │   │   └── send-otp.input.ts
│   │   └── email.service.ts                  # Simula el envío de correos imprimiendo en consola
│   │
│   └── transactions/
│       ├── adapters/
│       │   ├── interbank.adapter.ts          # Construye, firma y envía la transacción al sistema interbancario
│       │   └── tampered-interbank.adapter.ts # Igual al anterior pero altera el monto tras firmar
│       ├── contracts/
│       │   ├── transaction.input.ts          # Esquema de validación para la transferencia
│       │   └── transaction-summary.view.ts   # Respuesta con el resumen de la transacción
│       ├── gateway/
│       │   └── interbankGateway.ts           # Puerto (interfaz) que abstrae la comunicación interbancaria
│       └── transaction.entity.ts             # Define la entidad de transacción
│
└── shared/
    ├── errors/                               # Jerarquía de errores internos tipados
    │   ├── base-error.ts
    │   ├── conflict.error.ts
    │   ├── invalid-operation.error.ts
    │   ├── not-found.error.ts
    │   └── unauthorized.error.ts
    └── middleware/
        ├── auth.middleware.ts                # Verifica el JWT en el header Authorization
        ├── error-handler.middleware.ts       # Intercepta errores y responde con el código HTTP adecuado
        ├── rate-limit.middleware.ts          # Limita intentos fallidos por IP y correo
        └── validate.middleware.ts            # Valida el body de la petición con un esquema Zod
```

---

## Endpoints

### Usuarios

| Método | Endpoint  | Auth | Descripción          |
|--------|-----------|------|----------------------|
| POST   | `/users`  | No   | Registrar un usuario |

**Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "Abcd1234!"
}
```

---

### Autenticación

| Método | Endpoint       | Auth | Descripción                        |
|--------|----------------|------|------------------------------------|
| POST   | `/auth/login`  | No   | Iniciar sesión con credenciales    |
| POST   | `/auth/verify` | No   | Verificar OTP y obtener JWT        |

**POST /auth/login — Body:**
```json
{
  "email": "john.doe@example.com",
  "password": "Abcd1234!"
}
```

**POST /auth/verify — Body:**
```json
{
  "email": "john.doe@example.com",
  "code": "469585"
}
```

> El código OTP se imprime en consola simulando el envío por correo electrónico.

**Rate limiting:**
- `/auth/login` — máximo 10 intentos fallidos por ventana de 15 minutos
- `/auth/verify` — máximo 5 intentos fallidos por ventana de 5 minutos

---

### Transferencias

| Método | Endpoint                 | Auth | Descripción                                    |
|--------|--------------------------|------|------------------------------------------------|
| POST   | `/transactions`          | Sí   | Crear una transferencia interbancaria          |
| POST   | `/transactions/tampered` | Sí   | Simular una transferencia con mensaje alterado |

**Body:**
```json
{
  "amount": 1000000,
  "sourceAccount": "123456789",
  "destination": {
    "bank": "BBVA",
    "account": "987654321"
  }
}
```

> `/transactions/tampered` modifica el monto después de generar la firma HMAC, simulando una alteración del mensaje en tránsito. El sistema interbancario detectará la discrepancia y retornará `status: "failed"`.

---

## Flujo de autenticación

```
POST /users          → Registrar usuario
POST /auth/login     → Validar credenciales → Generar y enviar OTP
POST /auth/verify    → Validar OTP → Emitir JWT
POST /transactions   → Presentar JWT → Procesar transferencia
```

---

## Consideraciones

- **Sin persistencia:** los repositorios de usuarios y OTP son en memoria. Al reiniciar el servidor se pierde toda la información.
- **Sin módulo de cuentas:** el sistema no verifica que la cuenta de origen exista, pertenezca al usuario o tenga fondos. Estos aspectos se dan por válidos.
- **OTP único por usuario:** generar un nuevo OTP invalida automáticamente cualquier código anterior que no haya expirado.
- **Integridad de mensajes:** la firma HMAC-SHA256 se genera usando una canonical string con los campos ordenados alfabéticamente y el monto con dos decimales usando punto como separador. Cualquier desviación de este formato producirá hashes inconsistentes con el sistema receptor.