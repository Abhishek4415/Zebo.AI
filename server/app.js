import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import authRouter from "./routes/auth.route.js";
import userRouter from "./routes/user.route.js";
import interviewRouter from "./routes/interview.route.js";
import healthRouter from "./routes/health.route.js";
import logger from "./config/logger.js";

const app = express();

app.use(cors({
    origin: ["http://localhost:5173",
    "http://localhost:3000"
    ],
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// HTTP request logging
app.use(morgan(":method :status :response-time ms", {
    stream: {
        write: message => logger.info(message.trim())
    }
}));

// API routes
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/interview", interviewRouter);
app.use("/api", healthRouter);

app.get("/", (req, res) => {
    return res.json({ message: "Server started" });
});

export default app;