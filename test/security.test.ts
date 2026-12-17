import request, { Response } from "supertest";
import app from "../src/app";

describe("Helmet security headers", (): void => {
    it("should set security headers on the health endpoint", async (): Promise<void> => {
        // Arrange

        // Act
        const response: Response = await request(app).get("/api/v1/health");

        // Assert
        expect(response.status).toBe(200);
        expect(response.headers["x-content-type-options"]).toBe("nosniff");
        expect(response.headers["x-frame-options"]).toBe("DENY");
        expect(response.headers["strict-transport-security"]).toContain(
            "max-age=31536000"
        );
        expect(response.headers["x-download-options"]).toBe("noopen");
        expect(response.headers["x-xss-protection"]).toBe("0");
        expect(response.headers["x-powered-by"]).toBeUndefined();
    });

    it("should set security headers on the events endpoint", async (): Promise<void> => {
        // Arrange

        // Act
        const response: Response = await request(app)
            .post("/api/v1/events")
            .send({});

        // Assert
        expect(response.status).toBe(400);
        expect(response.headers["x-content-type-options"]).toBe("nosniff");
        expect(response.headers["x-frame-options"]).toBe("DENY");
        expect(response.headers["strict-transport-security"]).toContain(
            "max-age=31536000"
        );
        expect(response.headers["x-download-options"]).toBe("noopen");
        expect(response.headers["x-xss-protection"]).toBe("0");
        expect(response.headers["x-powered-by"]).toBeUndefined();
    });
});
