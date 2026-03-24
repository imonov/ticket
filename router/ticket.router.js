import { Router } from "express";
import {
    createNewTicket,
    deleteTicket,
    getAllTickets,
    updateTicket,
} from "../controller/ticket.controller.js";

export const ticketRouter = Router();
ticketRouter
    .get("/tickets", getAllTickets)
    .post("/tickets", createNewTicket)
    .put("/tickets/:id", updateTicket)
    .delete("/tickets/:id", deleteTicket);
