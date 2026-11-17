import Joi from "joi";

export const eventSchemas = {
    create: {
        body: Joi.object({
            name: Joi.string().min(3).max(100).required(),
            date: Joi.date().required(),
            capacity: Joi.number().integer().min(5).max(10000).required(),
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
};
