import { Router } from 'express';
import { TodoController } from './todo.controller.js';
import { validate } from '../../middleware/validate.middleware.js';
import { createTodoSchema, updateTodoSchema } from './todo.schema.js';
import { authGuard } from '../../middleware/auth.middleware.js';

const router = Router();

router.use(authGuard);

router.post('/projects/:projectId/todos', validate(createTodoSchema), TodoController.create);
router.put('/:id', validate(updateTodoSchema), TodoController.update);
router.patch('/:id/toggle', TodoController.toggle);
router.delete('/:id', TodoController.delete);

export default router;
