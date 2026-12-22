import type { UpdateBoardWithColumnsInput } from '../../shared/schemas/update-board-with-columns.schema.ts';
import { getUserBoard } from './resource-access.service.ts';
import prisma from '../database/prisma.ts';

export async function updateBoardWithColumns(
  userId: number,
  boardId: number,
  data: UpdateBoardWithColumnsInput,
) {
  return prisma.$transaction(async (tx) => {
    const board = await getUserBoard(userId, boardId, tx);
    if (!board) throw new Error('Board not found.');
    const existingColumns = await tx.column.findMany({
      where: { boardId },
      orderBy: { position: 'asc' },
    });
    const existingColumnIds = new Set(existingColumns.map(({ id }) => id));
    const submittedColumns = data.columns;
    if (!submittedColumns) throw new Error('Columns are required.');
    const submittedColumnIds = submittedColumns
      .map(({ id }) => id)
      .filter((id) => id !== undefined);
    const hasInvalidColumnId = submittedColumnIds.some(
      (submittedColumnId) => !existingColumnIds.has(submittedColumnId),
    );
    if (hasInvalidColumnId) {
      throw new Error('One or more columns do not belong to this board.');
    }
    const newBoard = await tx.board.update({
      where: { id: boardId },
      data: { name: data.name },
    });
    const columnsToDelete = existingColumns.filter((existingColumn) => {
      const isToDelete = !submittedColumnIds.includes(existingColumn.id);
      return isToDelete;
    });
    for (const existingColumn of existingColumns) {
      await tx.column.update({
        where: { id: existingColumn.id },
        data: { position: -existingColumn.position },
      });
    }
    for (const columnToDelete of columnsToDelete) {
      await tx.column.delete({ where: { id: columnToDelete.id } });
    }
    for (let i = 0; i < submittedColumns.length; i++) {
      const submittedColumn = submittedColumns[i];
      const position = i + 1;
      const isToCreate = submittedColumn.id === undefined;
      const isToUpdate = submittedColumn.id !== undefined;
      if (isToCreate) {
        await tx.column.create({
          data: {
            name: submittedColumn.name,
            color: submittedColumn.color,
            position,
            boardId,
          },
        });
      }
      if (isToUpdate) {
        await tx.column.update({
          where: { id: submittedColumn.id },
          data: {
            name: submittedColumn.name,
            color: submittedColumn.color,
            position,
          },
        });
      }
    }
    const newColumns = await tx.column.findMany({
      where: { boardId },
      orderBy: { position: 'asc' },
    });
    const newBoardWithColumns = { board: newBoard, columns: newColumns };
    return newBoardWithColumns;
  });
}
