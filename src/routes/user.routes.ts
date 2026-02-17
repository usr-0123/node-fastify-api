import { FastifyInstance } from "fastify";
import { createUser, getUsers } from "../controllers/user.controller.js";

export default async function userRoutes(app: FastifyInstance) {
    app.post("/users", createUser);
    app.get("/users", getUsers);
}