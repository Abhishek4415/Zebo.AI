import request from "supertest";
import app from "../app.js";

describe("Health APIs", () => {

    test("Server is healthy", async () => {
        const res = await request(app).get("/api/health");

        expect(res.statusCode).toBe(200);
        expect(res.body.status).toBe("healthy");
    });

    test("Database is not ready when disconnected", async () => {
        const res = await request(app).get("/api/ready");

        expect(res.statusCode).toBe(503);
    });

});