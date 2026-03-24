import { Router } from "express";
import {
    createUser,
    deleteUser,
    getAllUsers,
    updateUser,
} from "../controller/user.controller.js";

export const userRouter = Router();
userRouter
    .get("/users", getAllUsers)
    .post("/users", createUser)
    .put("/users/:id", updateUser)
    .delete("/users/:id", deleteUser);
