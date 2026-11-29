import { jest } from "@jest/globals";
import { askAi } from "../services/openRouter.service.js";

const messages = [
    { role: "user", content: "Evaluate this answer" }
];

beforeEach(() => {
    process.env.OPENROUTER_API_KEY = "test-key";
});

afterEach(() => {
    jest.restoreAllMocks();
});

describe("OpenRouter Service", () => {

    test("Return AI response successfully", async () => {
        jest.spyOn(globalThis, "fetch").mockResolvedValue({
            ok: true,
            json: async () => ({
                choices: [
                    {
                        message: {
                            content: '{"score":8}'
                        }
                    }
                ]
            })
        });

        const result = await askAi(messages);

        expect(result).toBe('{"score":8}');
    });

    test("Handle AI API failure", async () => {
        jest.spyOn(globalThis, "fetch").mockResolvedValue({
            ok: false,
            json: async () => ({
                error: { message: "API request failed" }
            })
        });

        await expect(askAi(messages))
            .rejects.toThrow("API request failed");
    });

    test("Reject empty messages", async () => {
        await expect(askAi([])).rejects.toThrow();
    });

});