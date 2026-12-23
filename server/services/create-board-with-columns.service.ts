import type { CreateBoardWithColumnsInput } from '../../shared/schemas/create-board-with-columns.schema.ts';
import prisma from '../database/prisma.ts';

export async function createBoardWithColumns(
  userId: number,
  position: number,
  data: CreateBoardWithColumnsInput,
) {
  return prisma.$transaction(async (tx) => {
    const boardName = data.name;
    const columns = data.columns;
    if (!columns) throw new Error('Column input required.');
    const newBoard = await tx.board.create({
      data: {
        name: boardName,
        position,
        userId,
      },
    });
    await tx.column.createMany({
      data: columns.map((column, index) => ({
        name: column.name,
        color: column.color,
        position: index + 1,
        boardId: newBoard.id,
      })),
    });
    const newColumns = await tx.column.findMany({
      where: { boardId: newBoard.id },
      orderBy: { position: 'asc' },
    });
    const newBoardWithColumns = { board: newBoard, columns: newColumns };
    return newBoardWithColumns;
  });
}
