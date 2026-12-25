import { Router } from 'express';
import { authenticate } from '../middlewares/authenticate.ts';
import { validateRequest } from '../middlewares/validate-request.ts';
import { validateParameterIds } from '../middlewares/validate-parameter.ts';
import { createBoardWithColumnsSchema } from '../../shared/schemas/create-board-with-columns.schema.ts';
import { updateBoardWithColumnsSchema } from '../../shared/schemas/update-board-with-columns.schema.ts';
import { updateBoardsPositionSchema } from '../../shared/schemas/update-boards-position.schema.ts';
import {
  getBoards,
  getBoard,
  createBoard,
  updateBoard,
  deleteBoard,
  updateBoardsPosition,
} from '../controllers/boards.ts';

const router = Router();

router.get('/', authenticate, getBoards);
router.get('/:boardId', authenticate, validateParameterIds, getBoard);
router.patch(
  '/',
  authenticate,
  validateRequest(updateBoardsPositionSchema),
  updateBoardsPosition,
);
router.post(
  '/',
  authenticate,
  validateRequest(createBoardWithColumnsSchema),
  createBoard,
);
router.patch(
  '/:boardId',
  authenticate,
  validateParameterIds,
  validateRequest(updateBoardWithColumnsSchema),
  updateBoard,
);
router.delete('/:boardId', authenticate, validateParameterIds, deleteBoard);

export default router;
