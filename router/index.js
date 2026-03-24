import { Router } from "express";
import { userRouter } from "./user.router.js";
import { concertRouter } from "./concert.router.js";
import { tariffRouter } from "./tariff.router.js";
import { ticketRouter } from "./ticket.router.js";

export const apiRouter = Router();
apiRouter.use(userRouter, concertRouter, tariffRouter, ticketRouter);
