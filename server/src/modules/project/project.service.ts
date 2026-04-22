import prisma from '../../lib/prisma.js';
import { AppError } from '../../middleware/error.middleware.js';
import type { CreateProjectInput, UpdateProjectInput } from './project.schema.js';

export const ProjectService = {
  getAll: async (userId: string) => {
    const projects = await prisma.project.findMany({
      where: { userId },
      include: {
        todos: {
          select: { id: true, completed: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return projects.map((project) => ({
      ...project,
      _count: { todos: project.todos.length },
      completedCount: project.todos.filter((t) => t.completed).length,
      todos: undefined,
    }));
  },

  getById: async (id: string, userId: string) => {
    const project = await prisma.project.findFirst({
      where: { id, userId },
      include: {
        todos: { orderBy: { createdAt: 'desc' } },
      },
    });

    if (!project) {
      throw new AppError(404, 'Project not found');
    }

    return project;
  },

  create: async (input: CreateProjectInput, userId: string) => {
    return prisma.project.create({
      data: {
        title: input.title,
        description: input.description,
        userId,
      },
    });
  },

  update: async (id: string, input: UpdateProjectInput, userId: string) => {
    const project = await prisma.project.findFirst({
      where: { id, userId },
    });

    if (!project) {
      throw new AppError(404, 'Project not found');
    }

    return prisma.project.update({
      where: { id },
      data: input,
    });
  },

  delete: async (id: string, userId: string) => {
    const project = await prisma.project.findFirst({
      where: { id, userId },
    });

    if (!project) {
      throw new AppError(404, 'Project not found');
    }

    return prisma.project.delete({ where: { id } });
  },
};
