export interface Subtask {
  id: number;
  position: number;
  createdAt: Date;
  updatedAt: Date;
  title: string;
  taskId: number;
  isCompleted: boolean;
}

export interface SubtaskInput {
  clientId: string;
  title: string;
  isCompleted: boolean;
  error?: string;
}
