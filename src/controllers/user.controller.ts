import { FastifyReply, FastifyRequest } from "fastify";
import User from "../models/user.model.js";

export const createUser = async (
    request: FastifyRequest,
    reply: FastifyReply
) => {
    const user = await User.create(request.body);
    reply.code(201).send(user);
};

export const getUsers = async (
    request: FastifyRequest,
    reply: FastifyReply
) => {
    const users = await User.find();
    reply.send(users);
};