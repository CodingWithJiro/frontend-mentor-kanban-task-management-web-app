import { z } from 'zod';

export const createBoardWithColumnsSchema = z.object({
  name: z.string().trim().min(1, 'Board name is required.'),
  columns: z
    .array(
      z.object({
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

export type CreateBoardWithColumnsInput = z.infer<
  typeof createBoardWithColumnsSchema
>;
