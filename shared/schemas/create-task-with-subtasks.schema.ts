import { z } from 'zod';

export const createTaskWithSubtasksSchema = z.object({
  title: z.string().trim().min(1, 'Task title is required.'),
  description: z.string().trim(),
  subtasks: z
    .array(
      z.object({
        title: z.string().trim().min(1, 'Subtask title is required'),
        isCompleted: z.boolean().default(false),
      }),
    )
    .optional(),
});

export type CreateTaskWithSubtasksInput = z.infer<
  typeof createTaskWithSubtasksSchema
>;
