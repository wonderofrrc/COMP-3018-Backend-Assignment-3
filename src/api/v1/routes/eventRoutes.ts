import express, { Router } from "express";
import { validateRequest } from "../middleware/validateRequest";
import { eventSchemas } from "../validation/eventValidation";
import * as eventController from "../controllers/eventController";

const router: Router = express.Router();

router.get("/", eventController.getAllEvents);

router.post(
    "/",
    validateRequest(eventSchemas.create),
    eventController.createEvent
);

router.get("/:id", eventController.getEventById);

router.put("/:id", eventController.updateEvent);

router.delete("/:id", eventController.deleteEvent);

export default router;
