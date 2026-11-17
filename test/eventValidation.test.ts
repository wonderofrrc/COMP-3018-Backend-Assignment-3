import { Request, Response, NextFunction } from "express";
import { validateRequest } from "../src/api/v1/middleware/validateRequest";
import { eventSchemas } from "../src/api/v1/validation/eventValidation";

describe("create event validation", (): void => {
    let mockReq: Partial<Request>;
    let mockRes: Partial<Response>;
    let mockNext: NextFunction;

    beforeEach((): void => {
        mockReq = {
            body: {},
            params: {},
            query: {},
        };
        mockRes = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        mockNext = jest.fn();
    });

    it("should return 400 when name is missing", (): void => {
        // Arrange
        mockReq.body = {
            date: "2027-12-25T09:00:00.000Z",
            capacity: 200,
        };
        const middleware: ReturnType<typeof validateRequest> =
            validateRequest(eventSchemas.create);

        // Act
        middleware(mockReq as Request, mockRes as Response, mockNext);

        // Assert
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({
            message: 'Validation error: "name" is required',
        });
        expect(mockNext).not.toHaveBeenCalled();
    });

    it("should return 400 when name is too short", (): void => {
        // Arrange
        mockReq.body = {
            name: "AB",
            date: "2027-12-25T09:00:00.000Z",
            capacity: 100,
        };
        const middleware: ReturnType<typeof validateRequest> =
            validateRequest(eventSchemas.create);

        // Act
        middleware(mockReq as Request, mockRes as Response, mockNext);

        // Assert
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({
            message:
                'Validation error: "name" length must be at least 3 characters long',
        });
        expect(mockNext).not.toHaveBeenCalled();
    });

    it("should return 400 when registrationCount exceeds capacity", (): void => {
        // Arrange
        mockReq.body = {
            name: "Overbooked Event",
            date: "2027-12-25T09:00:00.000Z",
            capacity: 100,
            registrationCount: 150,
        };
        const middleware: ReturnType<typeof validateRequest> =
            validateRequest(eventSchemas.create);

        // Act
        middleware(mockReq as Request, mockRes as Response, mockNext);

        // Assert
        expect(mockRes.status).toHaveBeenCalledWith(400);
        expect(mockRes.json).toHaveBeenCalledWith({
            message:
                'Validation error: "registrationCount" must be less than or equal to ref:capacity',
        });
        expect(mockNext).not.toHaveBeenCalled();
    });

    it("should apply default values for optional fields", (): void => {
        // Arrange
        mockReq.body = {
            name: "Small Event",
            date: "2027-12-25T09:00:00.000Z",
            capacity: 5,
        };
        const middleware: ReturnType<typeof validateRequest> =
            validateRequest(eventSchemas.create);

        // Act
        middleware(mockReq as Request, mockRes as Response, mockNext);

        // Assert
        expect(mockNext).toHaveBeenCalled();
        expect(mockRes.status).not.toHaveBeenCalled();
        expect(mockReq.body.registrationCount).toBe(0);
        expect(mockReq.body.status).toBe("active");
        expect(mockReq.body.category).toBe("general");
    });
});
