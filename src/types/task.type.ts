export interface Task {
  id: number;
  position: number;
  createdAt: Date;
  updatedAt: Date;
  title: string;
  description: string | null;
  columnId: number;
}
