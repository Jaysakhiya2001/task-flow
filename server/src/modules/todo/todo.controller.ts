import { Request, Response, NextFunction } from 'express';
import { TodoService } from './todo.service.js';

export const TodoController = {
  create: async (req: Request<{ projectId: string }>, res: Response, next: NextFunction) => {
    try {
      const todo = await TodoService.create(req.params.projectId, req.body, req.userId!);
      res.status(201).json({ success: true, data: todo });
    } catch (error) {
      next(error);
    }
  },

  update: async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    try {
      const todo = await TodoService.update(req.params.id, req.body, req.userId!);
      res.json({ success: true, data: todo });
    } catch (error) {
      next(error);
    }
  },

  toggle: async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    try {
      const todo = await TodoService.toggle(req.params.id, req.userId!);
      res.json({ success: true, data: todo });
    } catch (error) {
      next(error);
    }
  },

  delete: async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    try {
      await TodoService.delete(req.params.id, req.userId!);
      res.json({ success: true, message: 'Todo deleted' });
    } catch (error) {
      next(error);
    }
  },
};
