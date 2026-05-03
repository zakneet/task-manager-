export type TaskPriority = 'low' | 'medium' | 'high';
export type TaskStatus = 'pending' | 'in-progress' | 'completed' | 'cancelled';

export interface Task {
  id: number;
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string | Date;
  completed: boolean;
  tags: string[];
  status?: TaskStatus;
  createdAt?: string | Date;
  iconUrl?: string;
}

export interface CreateTaskDTO {
  title: string;
  description: string;
  priority: TaskPriority;
  dueDate: string | Date;
  tags: string[];
}

export interface UpdateTaskDTO extends Partial<CreateTaskDTO> {
  completed?: boolean;
  status?: TaskStatus;
}
