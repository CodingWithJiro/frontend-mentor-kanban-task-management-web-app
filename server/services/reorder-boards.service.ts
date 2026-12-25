import type { UpdateBoardsPositionInput } from '../../shared/schemas/update-boards-position.schema.ts';
import prisma from '../database/prisma.ts';

export async function reorderBoards(
  userId: number,
  data: UpdateBoardsPositionInput,
) {
  return prisma.$transaction(async (tx) => {
    const existingBoards = await tx.board.findMany({
      where: { userId },
      orderBy: { position: 'asc' },
    });
    const existingBoardIds = new Set(existingBoards.map(({ id }) => id));
    const submittedBoardIds = data.boardIds;
    const hasInvalidBoardId = submittedBoardIds.some(
      (submittedBoardId) => !existingBoardIds.has(submittedBoardId),
    );
    const hasDifferentSize =
      submittedBoardIds.length !== existingBoards.length ||
      new Set(submittedBoardIds).size !== submittedBoardIds.length;
    if (hasInvalidBoardId || hasDifferentSize) {
      throw new Error('Invalid submitted boards.');
    }
    for (const existingBoard of existingBoards) {
      await tx.board.update({
        where: { userId, id: existingBoard.id },
        data: { position: -existingBoard.position },
      });
    }
    for (let i = 0; i < submittedBoardIds.length; i++) {
      const submittedBoardId = submittedBoardIds[i];
      const newPosition = i + 1;
      await tx.board.update({
        where: { id: submittedBoardId },
        data: { position: newPosition },
      });
    }
    const newBoards = await tx.board.findMany({
      where: { userId },
      orderBy: { position: 'asc' },
    });
    return newBoards;
  });
}
