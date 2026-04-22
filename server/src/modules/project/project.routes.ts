import { Router } from 'express';
import { ProjectController } from './project.controller.js';
import { validate } from '../../middleware/validate.middleware.js';
import { createProjectSchema, updateProjectSchema } from './project.schema.js';
import { authGuard } from '../../middleware/auth.middleware.js';

const router = Router();

router.use(authGuard);

router.get('/', ProjectController.getAll);
router.post('/', validate(createProjectSchema), ProjectController.create);
router.get('/:id', ProjectController.getById);
router.put('/:id', validate(updateProjectSchema), ProjectController.update);
router.delete('/:id', ProjectController.delete);

export default router;
