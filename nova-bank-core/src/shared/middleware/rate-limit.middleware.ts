import rateLimit, {ipKeyGenerator} from "express-rate-limit";

export const verifyOtpRateLimit = rateLimit({
    windowMs: 5 * 60 * 1000,     // 15 min
    limit: 5,                    // 5 intentos por ventana
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: true, // Solo cuenta los intentos fallidos
    message: {
        error: "Demasiados intentos de verificación. Intenta nuevamente en unos minutos.",
    },
    keyGenerator: (req) => {
        const email = typeof req.body?.email === "string"
            ? req.body.email.toLowerCase().trim()
            : "unknown";

        const ip = ipKeyGenerator(req.ip ?? "unknown");
        return `${ip}:${email}`;
    },
});

export const loginRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
        error: "Demasiados intentos de inicio de sesión. Intenta nuevamente en unos minutos.",
    },
    keyGenerator: (req) => {
        const email = typeof req.body?.email === "string"
            ? req.body.email.toLowerCase().trim()
            : "unknown";

        const ip = ipKeyGenerator(req.ip ?? "unknown");
        return `${ip}:${email}`;
    },
});