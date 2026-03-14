import express, { Application } from "express";
import chatRoute from "./routes/chatRoute";

const app: Application = express();

app.use(express.json());
app.use("/chat", chatRoute);

export default app;
