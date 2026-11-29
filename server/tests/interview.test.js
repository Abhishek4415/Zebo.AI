import request from "supertest";
import app from "../app.js";

describe("Interview API Security", () => {

    test("Reject unauthorized interview generation", async () => {
        const res = await request(app)
            .post("/api/interview/generate");

        expect(res.statusCode).toBe(401);
    });

    test("Reject unauthorized answer submission", async () => {
        const res = await request(app)
            .post("/api/interview/submit-answer");

        expect(res.statusCode).toBe(401);
    });

    test("Reject unauthorized interview history", async () => {
        const res = await request(app)
            .get("/api/interview/history");

        expect(res.statusCode).toBe(401);
    });

    test("Reject unauthorized interview completion", async () => {
        const res = await request(app)
            .post("/api/interview/finish");

        expect(res.statusCode).toBe(401);
    });

});