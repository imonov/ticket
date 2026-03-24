import express from "express";
import cors from "cors";
import { apiRouter } from "./router/index.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api", apiRouter);

const PORT = 4000;

app.listen(PORT, () => {
    console.log(`Server running: http://127.0.0.1:${PORT}`);
});
