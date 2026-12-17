import dotenv from "dotenv";

dotenv.config();

import express, { Express } from "express";
import { getHelmetConfig } from "../config/helmetConfig";
import healthRouter from "./api/v1/routes/healthRoutes";
import eventRouter from "./api/v1/routes/eventRoutes";

const app: Express = express();

app.use(getHelmetConfig());
app.use(express.json());
app.use("/api/v1", healthRouter);
app.use("/api/v1/events", eventRouter);

export default app;
