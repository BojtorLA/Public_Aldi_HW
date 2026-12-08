import { test as base, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';

const apiUrl = process.env.API_BASE_URL || 'http://'; // URL-vel Kiegészítendő
const tasksEndpoint = `${apiUrl}/tasks`;

async function validateResponse(response, expectedStatus) {
  expect(response.status()).toBe(expectedStatus);

  if (expectedStatus === 204) {
    return null;
  }

  return await response.json();
}

const test = base.extend({
  task: async ({ request }, use) => {
    const taskData = {
      title: `Task ${randomUUID()}`,
      description: 'Playwright test',
      completed: false,
    };

    const response = await request.post(tasksEndpoint, {
      data: taskData,
    });

    const createdTask = await validateResponse(response, 201);

    let removed = false;

    await use({
      id: createdTask.id,
      data: taskData,
      markAsDeleted: () => {
        removed = true;
      },
    });

    if (!removed) {
      await request.delete(
        `${tasksEndpoint}/${createdTask.id}`
      );
    }
  },
});

test('POST /tasks creates task', async ({ task }) => {
  expect(task.data).toMatchObject({
    title: expect.any(String),
    description: expect.any(String),
    completed: false,
  });
});

test('GET /tasks/{id} returns task', async ({
  request,
  task,
}) => {
  const response = await request.get(
    `${tasksEndpoint}/${task.id}`,
  );

  const body = await validateResponse(response, 200);

  expect(body).toMatchObject({
    id: task.id,
    ...task.data,
  });
});

test('PUT /tasks/{id} updates task', async ({
  request,
  task,
}) => {
  const updatedData = {
    ...task.data,
    title: `${task.data.title} updated`,
    completed: true,
  };

  const response = await request.put(
    `${tasksEndpoint}/${task.id}`,
    {
      data: updatedData,
    },
  );

  const body = await validateResponse(response, 200);

  expect(body).toMatchObject({
    id: task.id,
    ...updatedData,
  });
});

test('DELETE /tasks/{id} removes task', async ({
  request,
  task,
}) => {
  const response = await request.delete(
    `${tasksEndpoint}/${task.id}`,
  );

  await validateResponse(response, 204);

  task.markAsDeleted();

  const checkResponse = await request.get(
    `${tasksEndpoint}/${task.id}`,
  );

  expect(checkResponse.status()).toBe(404);
});