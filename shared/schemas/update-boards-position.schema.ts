import { z } from 'zod';

export const updateBoardsPositionSchema = z.object({
  boardIds: z
    .array(z.number().int().positive())
    .min(2, 'At least two boards are required to reorder.'),
});

export type UpdateBoardsPositionInput = z.infer<
  typeof updateBoardsPositionSchema
>;
