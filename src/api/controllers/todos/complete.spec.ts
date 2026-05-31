import { app } from "@/app";
import request from "supertest";
import { describe, it, expect, beforeAll, afterAll } from "vitest";

describe("Complete Todo (e2e)", () => {
  beforeAll(async () => {
    await app.ready();
  });

  afterAll(async () => {
    await app.close();
  });

  it("should return 404 when the todo does not exist", async () => {
    const response = await request(app.server)
      .patch("/api/todos/non-existent-id/complete")
      .send();
    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: "Todo not found" });
  });

  it("should mark the todo as completed", async () => {
    // Create a new todo first
    const createResponse = await request(app.server)
      .post("/api/todos")
      .send({ title: "Test Todo", description: "Test description" });

    expect(createResponse.status).toBe(201);
    const createdTodo = createResponse.body;
    expect(createdTodo.completed).toBe(false);

    // Now mark it as completed
    const completeResponse = await request(app.server)
      .patch(`/api/todos/${createdTodo.id}/complete`)
      .send();

    expect(completeResponse.status).toBe(200);
    expect(completeResponse.body).toEqual(
      expect.objectContaining({
        id: createdTodo.id,
        completed: true,
      }),
    );
  });
});
