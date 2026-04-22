import prisma from '../../lib/prisma.js';
import { AppError } from '../../middleware/error.middleware.js';
import type { CreateTodoInput, UpdateTodoInput } from './todo.schema.js';

export const TodoService = {
  create: async (projectId: string, input: CreateTodoInput, userId: string) => {
    const project = await prisma.project.findFirst({
      where: { id: projectId, userId },
    });

    if (!project) {
      throw new AppError(404, 'Project not found');
    }

    return prisma.todo.create({
      data: {
        title: input.title,
        description: input.description,
        projectId,
      },
    });
  },

  update: async (id: string, input: UpdateTodoInput, userId: string) => {
    const todo = await prisma.todo.findFirst({
      where: { id, project: { userId } },
    });

    if (!todo) {
      throw new AppError(404, 'Todo not found');
    }

    return prisma.todo.update({
      where: { id },
      data: input,
    });
  },

  toggle: async (id: string, userId: string) => {
    const todo = await prisma.todo.findFirst({
      where: { id, project: { userId } },
    });

    if (!todo) {
      throw new AppError(404, 'Todo not found');
    }

    return prisma.todo.update({
      where: { id },
      data: { completed: !todo.completed },
    });
  },

  delete: async (id: string, userId: string) => {
    const todo = await prisma.todo.findFirst({
      where: { id, project: { userId } },
    });

    if (!todo) {
      throw new AppError(404, 'Todo not found');
    }

    return prisma.todo.delete({ where: { id } });
  },
};
