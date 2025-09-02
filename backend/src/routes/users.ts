import { Router } from 'express';
import { UserController } from '../controllers/UserController';

const router = Router();
const userController = new UserController();

// CRUD básico
router.post('/', userController.create);
router.get('/:id', userController.findOne);
router.put('/:id', userController.update);
router.delete('/:id', userController.delete);

// Listar todos os usuários
router.get('/', userController.findAll);

// Listar hábitos de um usuário
router.get('/:id/habits', userController.getUserHabits);

// Listar progresso de um usuário
router.get('/:id/progress', userController.getUserProgress);

export default router;