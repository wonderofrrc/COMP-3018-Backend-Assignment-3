import dotenv from "dotenv";

dotenv.config();

import express, { Express } from "express";
import cors from "cors";
import { getHelmetConfig } from "../config/helmetConfig";
import { getCorsOptions } from "../config/corsConfig";
import setupSwagger from "../config/swagger";
import healthRouter from "./api/v1/routes/healthRoutes";
import eventRouter from "./api/v1/routes/eventRoutes";

const app: Express = express();

app.use(getHelmetConfig());
app.use(cors(getCorsOptions()));
app.use(express.json());
app.use("/api/v1", healthRouter);
app.use("/api/v1/events", eventRouter);
setupSwagger(app);

export default app;
