import type { CreateTaskWithSubtasksInput } from '../../shared/schemas/create-task-with-subtasks.schema.ts';
import prisma from '../database/prisma.ts';

export async function createTaskWithSubtasks(
  columnId: number,
  position: number,
  data: CreateTaskWithSubtasksInput,
) {
  return prisma.$transaction(async (tx) => {
    const { title, description, subtasks } = data;
    if (!subtasks) throw new Error('Subtask input required.');
    const newTask = await tx.task.create({
      data: {
        title,
        description,
        position,
        columnId,
      },
    });
    await tx.subtask.createMany({
      data: subtasks.map((subtask, index) => ({
        title: subtask.title,
        isCompleted: subtask.isCompleted,
        position: index + 1,
        taskId: newTask.id,
      })),
    });
    const newSubtasks = await tx.subtask.findMany({
      where: { taskId: newTask.id },
      orderBy: { position: 'asc' },
    });
    const newTaskWithSubtasks = { task: newTask, subtasks: newSubtasks };
    return newTaskWithSubtasks;
  });
}
