interface Task {
  id: string;
  title: string;
}

interface Column {
  id: string;
  title: string;
  tasks: Task[];
}

export interface KanbanState {
  columns: Column[];
}
