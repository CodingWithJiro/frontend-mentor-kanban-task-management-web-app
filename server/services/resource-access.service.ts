import type { Prisma } from '../../generated/prisma/client.ts';
import prisma from '../database/prisma.ts';

type PrismaClientOrTransaction = typeof prisma | Prisma.TransactionClient;

export async function getUserBoard(
  userId: number,
  boardId: number,
  db: PrismaClientOrTransaction = prisma,
) {
  const userBoard = await db.board.findUnique({
    where: {
      id: boardId,
      userId,
    },
  });
  return userBoard;
}

export async function getBoardColumn(
  boardId: number,
  columnId: number,
  db: PrismaClientOrTransaction = prisma,
) {
  const boardColumn = await db.column.findUnique({
    where: {
      id: columnId,
      boardId,
    },
  });
  return boardColumn;
}

export async function getColumnTask(
  columnId: number,
  taskId: number,
  db: PrismaClientOrTransaction = prisma,
) {
  const columnTask = await db.task.findUnique({
    where: {
      id: taskId,
      columnId,
    },
  });
  return columnTask;
}

export async function getTaskSubtask(
  taskId: number,
  subtaskId: number,
  db: PrismaClientOrTransaction = prisma,
) {
  const taskSubtask = await db.subtask.findUnique({
    where: {
      id: subtaskId,
      taskId,
    },
  });
  return taskSubtask;
}
