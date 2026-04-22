import { Request, Response, NextFunction } from 'express';
import { ProjectService } from './project.service.js';

export const ProjectController = {
  getAll: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const projects = await ProjectService.getAll(req.userId!);
      res.json({ success: true, data: projects });
    } catch (error) {
      next(error);
    }
  },

  getById: async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    try {
      const project = await ProjectService.getById(req.params.id, req.userId!);
      res.json({ success: true, data: project });
    } catch (error) {
      next(error);
    }
  },

  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const project = await ProjectService.create(req.body, req.userId!);
      res.status(201).json({ success: true, data: project });
    } catch (error) {
      next(error);
    }
  },

  update: async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    try {
      const project = await ProjectService.update(req.params.id, req.body, req.userId!);
      res.json({ success: true, data: project });
    } catch (error) {
      next(error);
    }
  },

  delete: async (req: Request<{ id: string }>, res: Response, next: NextFunction) => {
    try {
      await ProjectService.delete(req.params.id, req.userId!);
      res.json({ success: true, message: 'Project deleted' });
    } catch (error) {
      next(error);
    }
  },
};
