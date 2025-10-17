import express from "express";
import cors from "cors";
import itemsRouter from "./routes/items";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.json({ success: true, data: "Shopping List API" }));
app.use("/items", itemsRouter);
app.use((req, res) => res.status(404).json({ success: false, error: { message: "Route not found" } }));
app.use(errorHandler);

export default app;