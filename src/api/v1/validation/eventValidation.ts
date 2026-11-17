import Joi from "joi";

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
