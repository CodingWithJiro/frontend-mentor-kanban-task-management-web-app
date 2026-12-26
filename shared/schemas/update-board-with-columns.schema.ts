import { z } from 'zod';

export const updateBoardWithColumnsSchema = z.object({
  name: z.string().trim().min(1, 'Board name is required.'),
  columns: z
    .array(
      z.object({
        id: z.number().int().positive().optional(),
        name: z.string().trim().min(1, 'Column name is required.'),
        color: z
          .string()
          .trim()
          .regex(/^#[0-9a-f]{6}$/i, 'Color must be a valid hexadecimal color.'),
      }),
    )
    .min(1, 'A board must have at least one column.')
    .optional(),
});

export type UpdateBoardWithColumnsInput = z.infer<
  typeof updateBoardWithColumnsSchema
>;
