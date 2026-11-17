import Joi from "joi";

export const eventSchemas = {
    create: {
        body: Joi.object({
            name: Joi.string().required(),
            date: Joi.date().required(),
            capacity: Joi.number().required(),
        }),
    },
};
