import cors from "@elysiajs/cors";

const allowedOrigins = [process.env.CORS_ORIGIN];

export const corsMiddleware = cors({
  origin: (request) => {
    const extractedOrigin = request.headers.get("origin");

    return extractedOrigin !== null && allowedOrigins.includes(extractedOrigin);
  },

  credentials: true,

  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],

  allowedHeaders: ["Content-Type", "Authorization"],

  maxAge: 86400,
});
