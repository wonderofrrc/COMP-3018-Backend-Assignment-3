import * as eventService from "../src/api/v1/services/eventService";
import * as firestoreRepository from "../src/api/v1/repositories/firestoreRepository";
import { Event } from "../src/api/v1/models/eventModel";

jest.mock("../src/api/v1/repositories/firestoreRepository");

describe("eventService", (): void => {
    beforeEach((): void => {
        jest.clearAllMocks();
    });

    describe("createEvent", (): void => {
        it("should create an event and return it with an id", async (): Promise<void> => {
            // Arrange
            const eventData: eventService.CreateEventInput = {
                name: "Tech Conference 2025",
                date: new Date("2027-12-25T09:00:00.000Z"),
                capacity: 200,
                registrationCount: 50,
                status: "active",
                category: "conference",
            };
            const mockId: string = "test-event-id";
            (firestoreRepository.createDocument as jest.Mock).mockResolvedValue(
                mockId
            );

            // Act
            const result: Event = await eventService.createEvent(eventData);

            // Assert
            expect(firestoreRepository.createDocument).toHaveBeenCalledWith(
                "events",
                expect.objectContaining({
                    name: "Tech Conference 2025",
                    capacity: 200,
                    registrationCount: 50,
                    status: "active",
                    category: "conference",
                    createdAt: expect.any(Date),
                    updatedAt: expect.any(Date),
                })
            );
            expect(result.id).toBe(mockId);
            expect(result.name).toBe("Tech Conference 2025");
        });
    });

    describe("getAllEvents", (): void => {
        it("should return all events from the repository", async (): Promise<void> => {
            // Arrange
            const mockDate: Date = new Date("2027-12-25T09:00:00.000Z");
            const mockSnapshot: { docs: Array<{ id: string; data: () => object }> } =
                {
                    docs: [
                        {
                            id: "event-1",
                            data: (): object => ({
                                name: "Tech Conference 2025",
                                date: { toDate: (): Date => mockDate },
                                capacity: 200,
                                registrationCount: 50,
                                status: "active",
                                category: "conference",
                                createdAt: { toDate: (): Date => mockDate },
                                updatedAt: { toDate: (): Date => mockDate },
                            }),
                        },
                    ],
                };
            (firestoreRepository.getDocuments as jest.Mock).mockResolvedValue(
                mockSnapshot
            );

            // Act
            const result: Event[] = await eventService.getAllEvents();

            // Assert
            expect(firestoreRepository.getDocuments).toHaveBeenCalledWith(
                "events"
            );
            expect(result).toHaveLength(1);
            expect(result[0].id).toBe("event-1");
            expect(result[0].name).toBe("Tech Conference 2025");
        });
    });

    describe("getEventById", (): void => {
        it("should return an event when it exists", async (): Promise<void> => {
            // Arrange
            const mockDate: Date = new Date("2027-12-25T09:00:00.000Z");
            const mockDoc: { id: string; data: () => object } = {
                id: "event-1",
                data: (): object => ({
                    name: "Tech Conference 2025",
                    date: { toDate: (): Date => mockDate },
                    capacity: 200,
                    registrationCount: 50,
                    status: "active",
                    category: "conference",
                    createdAt: { toDate: (): Date => mockDate },
                    updatedAt: { toDate: (): Date => mockDate },
                }),
            };
            (firestoreRepository.getDocumentById as jest.Mock).mockResolvedValue(
                mockDoc
            );

            // Act
            const result: Event | null =
                await eventService.getEventById("event-1");

            // Assert
            expect(firestoreRepository.getDocumentById).toHaveBeenCalledWith(
                "events",
                "event-1"
            );
            expect(result).not.toBeNull();
            expect(result?.id).toBe("event-1");
            expect(result?.name).toBe("Tech Conference 2025");
        });
    });

    describe("updateEvent", (): void => {
        it("should update an existing event and return it", async (): Promise<void> => {
            // Arrange
            const mockDate: Date = new Date("2027-12-25T09:00:00.000Z");
            const existingDoc: { id: string; data: () => object } = {
                id: "event-1",
                data: (): object => ({
                    name: "Tech Conference 2025",
                    date: { toDate: (): Date => mockDate },
                    capacity: 200,
                    registrationCount: 50,
                    status: "active",
                    category: "conference",
                    createdAt: { toDate: (): Date => mockDate },
                    updatedAt: { toDate: (): Date => mockDate },
                }),
            };
            const updatedDoc: { id: string; data: () => object } = {
                id: "event-1",
                data: (): object => ({
                    name: "Updated Conference",
                    date: { toDate: (): Date => mockDate },
                    capacity: 250,
                    registrationCount: 50,
                    status: "active",
                    category: "conference",
                    createdAt: { toDate: (): Date => mockDate },
                    updatedAt: { toDate: (): Date => mockDate },
                }),
            };
            (firestoreRepository.getDocumentById as jest.Mock)
                .mockResolvedValueOnce(existingDoc)
                .mockResolvedValueOnce(updatedDoc);
            (firestoreRepository.updateDocument as jest.Mock).mockResolvedValue(
                undefined
            );

            // Act
            const result: Event | null = await eventService.updateEvent(
                "event-1",
                { name: "Updated Conference", capacity: 250 }
            );

            // Assert
            expect(firestoreRepository.updateDocument).toHaveBeenCalledWith(
                "events",
                "event-1",
                expect.objectContaining({
                    name: "Updated Conference",
                    capacity: 250,
                    updatedAt: expect.any(Date),
                })
            );
            expect(result).not.toBeNull();
            expect(result?.name).toBe("Updated Conference");
            expect(result?.capacity).toBe(250);
        });
    });

    describe("deleteEvent", (): void => {
        it("should delete an existing event and return true", async (): Promise<void> => {
            // Arrange
            const existingDoc: { id: string } = { id: "event-1" };
            (firestoreRepository.getDocumentById as jest.Mock).mockResolvedValue(
                existingDoc
            );
            (firestoreRepository.deleteDocument as jest.Mock).mockResolvedValue(
                undefined
            );

            // Act
            const result: boolean = await eventService.deleteEvent("event-1");

            // Assert
            expect(firestoreRepository.getDocumentById).toHaveBeenCalledWith(
                "events",
                "event-1"
            );
            expect(firestoreRepository.deleteDocument).toHaveBeenCalledWith(
                "events",
                "event-1"
            );
            expect(result).toBe(true);
        });
    });
});
