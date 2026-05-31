import { makeTodoRepository } from "@/core/factories/repositories";
import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";

export async function complete(request: FastifyRequest, reply: FastifyReply) {
  const paramSchema = z.object({
    id: z.string(),
  });

  const paramResult = paramSchema.safeParse(request.params);

  if (!paramResult.success) {
    return reply.status(400).send({
      error: "Invalid request parameters",
    });
  }

  const todoRepository = makeTodoRepository();

  const todo = await todoRepository.getById(paramResult.data.id);

  if (!todo) {
    return reply.status(404).send({ error: "Todo not found" });
  }

  todo.completed = true;

  const updatedTodo = await todoRepository.update(paramResult.data.id, todo);

  return reply.send(updatedTodo);
}
