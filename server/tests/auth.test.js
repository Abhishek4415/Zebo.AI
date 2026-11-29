import request from "supertest";
import jwt from "jsonwebtoken";
import express from "express";
import { isAuth } from "../middlewares/isAuth.js";

process.env.JWT_SECRET = "test-secret";

const app = express();

app.get("/protected", isAuth, (req, res) => {
    res.json({ userId: req.userId });
});

describe("Authentication Middleware", () => {

    test("Reject missing token", async () => {
        const res = await request(app).get("/protected");

        expect(res.statusCode).toBe(401);
    });

    test("Reject invalid token", async () => {
        const res = await request(app)
            .get("/protected")
            .set("Authorization", "Bearer invalid-token");

        expect(res.statusCode).toBe(401);
    });

    test("Accept valid token", async () => {
        const token = jwt.sign(
            { userId: "test-user" },
            process.env.JWT_SECRET
        );

        const res = await request(app)
            .get("/protected")
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(200);
        expect(res.body.userId).toBe("test-user");
    });

    test("Reject expired token", async () => {
        const token = jwt.sign(
            { userId: "test-user" },
            process.env.JWT_SECRET,
            { expiresIn: -1 }
        );

        const res = await request(app)
            .get("/protected")
            .set("Authorization", `Bearer ${token}`);

        expect(res.statusCode).toBe(401);
    });

});