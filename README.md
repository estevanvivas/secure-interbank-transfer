# secure-interbank-transfer

Implementación de un sistema bancario ficticio (**Nova Bank**) que demuestra dos mecanismos de seguridad fundamentales: autenticación de dos factores y verificación de integridad de mensajes entre sistemas.

El proyecto fue desarrollado como taller académico con el objetivo de abordar estos conceptos desde un contexto real. En lugar de construir dos sistemas genéricos, se diseñó un escenario donde un banco necesita permitir a sus clientes realizar transferencias hacia otras entidades financieras a través de una red interbancaria, lo que da sentido natural a ambos mecanismos de seguridad.

---

## Sistemas

El repositorio contiene dos aplicaciones independientes que se comunican a través de HTTP:

| Sistema            | Tecnología            | Descripción                                                                           |
|--------------------|-----------------------|---------------------------------------------------------------------------------------|
| `nova-bank-core`   | Node.js + TypeScript  | API principal del banco. Gestiona usuarios, autenticación 2FA y transferencias        |
| `interbank-system` | Java 21 + Spring Boot | Red de pagos interbancaria. Recibe y procesa transferencias verificando su integridad |

El hecho de que ambos sistemas estén construidos en tecnologías diferentes no es casualidad — refleja que en la práctica estos sistemas pertenecen a organizaciones distintas y se comunican únicamente a través de una interfaz bien definida. Esta separación también añade un reto real al ejercicio: garantizar que la verificación HMAC-SHA256 funcione correctamente entre dos entornos de ejecución distintos.

Cada sistema tiene su propio README con instrucciones de instalación, configuración y uso:

- [`nova-bank-core/README.md`](./nova-bank-core/README.md)
- [`interbank-system/README.md`](./interbank-system/README.md)

---

## Mecanismos de seguridad

### Autenticación de dos factores

El acceso al sistema requiere dos pasos: validación de credenciales y verificación de un código OTP enviado al correo del usuario. Solo si ambos factores son correctos se emite un JWT de acceso. Esto garantiza que obtener la contraseña de un usuario no es suficiente para acceder al sistema.

### Integridad de mensajes

Cada transferencia enviada al sistema interbancario incluye una firma HMAC-SHA256 generada a partir del contenido del mensaje y un secreto compartido entre ambos sistemas. El sistema receptor reconstruye la firma de forma independiente y rechaza cualquier mensaje donde no coincida, detectando cualquier alteración en tránsito.

---

## Requisitos previos

- Node.js 18+
- Java 21+
- npm 9+

---

## Ejecución

Ambos sistemas deben estar corriendo simultáneamente. El sistema interbancario debe iniciarse primero ya que el sistema principal depende de él.

**1. Sistema interbancario:**
```bash
cd interbank-system
./mvnw spring-boot:run
```

**2. Nova Bank API:**
```bash
cd nova-bank-core
npm install
npm run dev
```

> Asegúrate de que `INTERBANK_HASH_SECRET` en Nova Bank y `interbank.hash-secret` en el sistema interbancario tengan exactamente el mismo valor, de lo contrario todas las transferencias serán rechazadas.