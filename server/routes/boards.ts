import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.ts';
import { validateRequest } from '../middlewares/validate-request.ts';
import { validateParameterIds } from '../middlewares/validate-parameter.ts';
import { createBoardSchema } from '../../shared/schemas/create-board.schema.ts';
import { updateBoardWithColumnsSchema } from '../../shared/schemas/update-board-with-columns.schema.ts';
import {
  getBoards,
  getBoard,
  createBoard,
  updateBoard,
  deleteBoard,
} from '../controllers/boards.ts';

const router = Router();

router.get('/', authenticate, getBoards);
router.get('/:boardId', authenticate, validateParameterIds, getBoard);
router.post('/', authenticate, validateRequest(createBoardSchema), createBoard);
router.patch(
  '/:boardId',
  authenticate,
  validateParameterIds,
  validateRequest(updateBoardWithColumnsSchema),
  updateBoard,
);
router.delete('/:boardId', authenticate, validateParameterIds, deleteBoard);

export default router;
