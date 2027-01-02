import type { Request, Response } from 'express';
import prisma from '../database/prisma.ts';
import { getNormalizedDescription } from '../utils/description.ts';
import { createTaskWithSubtasks } from '../services/create-task-with-subtasks.service.ts';
import {
  getBoardColumn,
  getColumnTask,
  getUserBoard,
} from '../services/resource-access.service.ts';

export async function getTasks(req: Request, res: Response) {
  const userId = req.userId!;
  const boardId = Number(req.params.boardId);
  const board = await getUserBoard(userId, boardId);
  if (!board) {
    return res.status(404).json({ message: 'Board not found.' });
  }
  const columnId = Number(req.params.columnId);
  const column = await getBoardColumn(boardId, columnId);
  if (!column) {
    return res.status(404).json({ message: 'Column not found.' });
  }
  const tasks = await prisma.task.findMany({
    where: { columnId },
    orderBy: { position: 'asc' },
  });
  return res.status(200).json({
    message: 'Tasks retrieved successfully.',
    tasks,
  });
}

export async function getTask(req: Request, res: Response) {
  const userId = req.userId!;
  const boardId = Number(req.params.boardId);
  const board = await getUserBoard(userId, boardId);
  if (!board) {
    return res.status(404).json({ message: 'Board not found.' });
  }
  const columnId = Number(req.params.columnId);
  const column = await getBoardColumn(boardId, columnId);
  if (!column) {
    return res.status(404).json({ message: 'Column not found.' });
  }
  const taskId = Number(req.params.taskId);
  const task = await getColumnTask(columnId, taskId);
  if (!task) {
    return res.status(404).json({ message: 'Task not found.' });
  }
  return res.status(200).json({
    message: 'Task retrieved successfully.',
    task,
  });
}

export async function createTask(req: Request, res: Response) {
  const userId = req.userId!;
  const { title, description, subtasks } = req.body;
  const normalizedDescription = getNormalizedDescription(description);
  const boardId = Number(req.params.boardId);
  const board = await getUserBoard(userId, boardId);
  if (!board) {
    return res.status(404).json({ message: 'Board not found.' });
  }
  const columnId = Number(req.params.columnId);
  const column = await getBoardColumn(boardId, columnId);
  if (!column) {
    return res.status(404).json({ message: 'Column not found.' });
  }
  const lastTask = await prisma.task.findFirst({
    where: { columnId },
    orderBy: { position: 'desc' },
    select: { position: true },
  });
  const position = lastTask ? lastTask.position + 1 : 1;
  if (subtasks) {
    const newTaskWithSubtasks = await createTaskWithSubtasks(
      columnId,
      position,
      {
        title,
        description,
        subtasks,
      },
    );
    return res.status(201).json({
      message: 'Task and subtasks created successfully.',
      task: newTaskWithSubtasks.task,
      subtasks: newTaskWithSubtasks.subtasks,
    });
  }
  const task = await prisma.task.create({
    data: {
      title,
      description: normalizedDescription,
      position,
      columnId,
    },
  });
  return res.status(201).json({
    message: 'Task created successfully.',
    task,
  });
}

export async function updateTask(req: Request, res: Response) {
  const userId = req.userId!;
  const { title, description } = req.body;
  const normalizedDescription = getNormalizedDescription(description);
  const boardId = Number(req.params.boardId);
  const board = await getUserBoard(userId, boardId);
  if (!board) {
    return res.status(404).json({ message: 'Board not found.' });
  }
  const columnId = Number(req.params.columnId);
  const column = await getBoardColumn(boardId, columnId);
  if (!column) {
    return res.status(404).json({ message: 'Column not found.' });
  }
  const taskId = Number(req.params.taskId);
  const task = await getColumnTask(columnId, taskId);
  if (!task) {
    return res.status(404).json({ message: 'Task not found.' });
  }
  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      title,
      description: normalizedDescription,
    },
  });
  return res.status(200).json({
    message: 'Task updated successfully.',
    task: updatedTask,
  });
}

export async function deleteTask(req: Request, res: Response) {
  const userId = req.userId!;
  const boardId = Number(req.params.boardId);
  const board = await getUserBoard(userId, boardId);
  if (!board) {
    return res.status(404).json({ message: 'Board not found.' });
  }
  const columnId = Number(req.params.columnId);
  const column = await getBoardColumn(boardId, columnId);
  if (!column) {
    return res.status(404).json({ message: 'Column not found.' });
  }
  const taskId = Number(req.params.taskId);
  const existingTask = await getColumnTask(columnId, taskId);
  if (!existingTask) {
    return res.status(404).json({ message: 'Task not found.' });
  }
  await prisma.task.delete({ where: { id: taskId } });
  return res.status(200).json({ message: 'Task successfully deleted.' });
}
