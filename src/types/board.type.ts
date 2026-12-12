export interface Board {
  id: number;
  name: string;
  position: number;
  userId: number;
  createdAt: Date;
  updateAt: Date;
}

export type Actions = 'EDIT' | 'DELETE' | null;
