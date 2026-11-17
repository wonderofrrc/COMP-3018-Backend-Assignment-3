import { Request, Response, NextFunction } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as eventService from "../services/eventService";
import { Event } from "../models/eventModel";

export const getAllEvents = async (
    _req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const events: Event[] = await eventService.getAllEvents();

        res.status(HTTP_STATUS.OK).json({
            message: "Events retrieved",
            count: events.length,
            data: events,
        });
    } catch (error: unknown) {
        next(error);
    }
};

export const getEventById = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id: string = req.params.id as string;
        const event: Event | null = await eventService.getEventById(id);

        if (!event) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Event not found",
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json({
            message: "Event retrieved",
            data: event,
        });
    } catch (error: unknown) {
        next(error);
    }
};

export const createEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const {
            name,
            date,
            capacity,
            registrationCount,
            status,
            category,
        }: eventService.CreateEventInput = req.body;

        const newEvent: Event = await eventService.createEvent({
            name,
            date,
            capacity,
            registrationCount,
            status,
            category,
        });

        res.status(HTTP_STATUS.CREATED).json({
            message: "Event created",
            data: newEvent,
        });
    } catch (error: unknown) {
        next(error);
    }
};

export const updateEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id: string = req.params.id as string;
        const {
            name,
            date,
            capacity,
            registrationCount,
            status,
            category,
        }: eventService.UpdateEventInput = req.body;

        const updatedEvent: Event | null = await eventService.updateEvent(id, {
            name,
            date,
            capacity,
            registrationCount,
            status,
            category,
        });

        if (!updatedEvent) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Event not found",
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json({
            message: "Event updated",
            data: updatedEvent,
        });
    } catch (error: unknown) {
        next(error);
    }
};

export const deleteEvent = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {
    try {
        const id: string = req.params.id as string;
        const deleted: boolean = await eventService.deleteEvent(id);

        if (!deleted) {
            res.status(HTTP_STATUS.NOT_FOUND).json({
                message: "Event not found",
            });
            return;
        }

        res.status(HTTP_STATUS.OK).json({
            message: "Event deleted",
        });
    } catch (error: unknown) {
        next(error);
    }
};
