import { Router } from 'express';
import { HabitController } from '../controllers/HabitController';
import { authenticate } from '../middlewares/authenticate';

const router = Router();
const habitController = new HabitController();

// Todas as rotas de hábitos são protegidas
router.use(authenticate);

router.post('/', habitController.create);
router.get('/', habitController.findAll);
router.get('/:id', habitController.findOne);
router.put('/:id', habitController.update);
router.delete('/:id', habitController.delete);

export default router;