import Joi from "joi";

/**
 * @openapi
 * components:
 *   schemas:
 *     Event:
 *       type: object
 *       required:
 *         - id
 *         - name
 *         - date
 *         - capacity
 *         - registrationCount
 *         - status
 *         - category
 *         - createdAt
 *         - updatedAt
 *       properties:
 *         id:
 *           type: string
 *           example: "abc123"
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 100
 *           example: "Tech Conference"
 *         date:
 *           type: string
 *           format: date-time
 *           example: "2027-06-15T09:00:00.000Z"
 *         capacity:
 *           type: integer
 *           minimum: 5
 *           maximum: 10000
 *           example: 100
 *         registrationCount:
 *           type: integer
 *           example: 0
 *         status:
 *           type: string
 *           enum: [active, cancelled, completed]
 *           example: active
 *         category:
 *           type: string
 *           enum: [conference, workshop, meetup, seminar, general]
 *           example: conference
 *         createdAt:
 *           type: string
 *           format: date-time
 *         updatedAt:
 *           type: string
 *           format: date-time
 *     EventCreate:
 *       type: object
 *       required:
 *         - name
 *         - date
 *         - capacity
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 100
 *           example: "Tech Conference"
 *         date:
 *           type: string
 *           format: date-time
 *           example: "2027-06-15T09:00:00.000Z"
 *         capacity:
 *           type: integer
 *           minimum: 5
 *           maximum: 10000
 *           example: 100
 *         registrationCount:
 *           type: integer
 *           default: 0
 *           example: 0
 *         status:
 *           type: string
 *           enum: [active, cancelled, completed]
 *           default: active
 *         category:
 *           type: string
 *           enum: [conference, workshop, meetup, seminar, general]
 *           default: general
 *     EventUpdate:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           minLength: 3
 *           maxLength: 100
 *         date:
 *           type: string
 *           format: date-time
 *         capacity:
 *           type: integer
 *           minimum: 5
 *           maximum: 10000
 *         registrationCount:
 *           type: integer
 *         status:
 *           type: string
 *           enum: [active, cancelled, completed]
 *         category:
 *           type: string
 *           enum: [conference, workshop, meetup, seminar, general]
 *     ValidationError:
 *       type: object
 *       required:
 *         - message
 *       properties:
 *         message:
 *           type: string
 *           example: "Validation error: \"name\" is required"
 *     NotFoundError:
 *       type: object
 *       required:
 *         - message
 *       properties:
 *         message:
 *           type: string
 *           example: "Event not found"
 */

export const eventSchemas = {
    create: {
        body: Joi.object({
            name: Joi.string().min(3).max(100).required(),
            date: Joi.date().iso().greater("now").required(),
            capacity: Joi.number().integer().min(5).max(10000).required(),
            registrationCount: Joi.number()
                .integer()
                .max(Joi.ref("capacity"))
                .default(0),
            status: Joi.string()
                .valid("active", "cancelled", "completed")
                .default("active"),
            category: Joi.string()
                .valid(
                    "conference",
                    "workshop",
                    "meetup",
                    "seminar",
                    "general"
                )
                .default("general"),
        }),
    },

    getById: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },

    update: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
        body: Joi.object({
            name: Joi.string().min(3).max(100),
            date: Joi.date().iso().greater("now"),
            capacity: Joi.number().integer().min(5).max(10000),
            registrationCount: Joi.number()
                .integer()
                .max(Joi.ref("capacity")),
            status: Joi.string().valid("active", "cancelled", "completed"),
            category: Joi.string().valid(
                "conference",
                "workshop",
                "meetup",
                "seminar",
                "general"
            ),
        }),
    },

    delete: {
        params: Joi.object({
            id: Joi.string().required(),
        }),
    },
};
