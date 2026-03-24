import { Router } from "express";
import {
    createConcert,
    deleteConcert,
    getAllConcerts,
    updateConcert,
} from "../controller/concert.controller.js";

export const concertRouter = Router();
concertRouter
    .get("/concerts", getAllConcerts)
    .post("/concerts", createConcert)
    .put("/concerts/:id", updateConcert)
    .delete("/concerts/:id", deleteConcert);
