export interface Column {
  id: number;
  name: string;
  color: string;
  position: number;
  boardId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ColumnInput {
  clientId: string;
  id?: number;
  name: string;
  color: string;
  error?: string;
}
