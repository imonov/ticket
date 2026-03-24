import { Router } from "express";
import {
    createNewTariff,
    deleteTariff,
    getAllTariffs,
    updateTariff,
} from "../controller/tariff.controller.js";

export const tariffRouter = Router();

tariffRouter
    .get("/tariffs", getAllTariffs)
    .post("/tariffs", createNewTariff)
    .put("/tariffs/:id", updateTariff)
    .delete("/tariffs/:id", deleteTariff);
