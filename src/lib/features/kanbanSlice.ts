import { createSlice } from "@reduxjs/toolkit";

import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import { KanbanState } from "@/types/interfaces";

const initialState: KanbanState = {
  columns: [
    { id: "todo", title: "To Do", tasks: [] },
    { id: "inprogresss", title: "In Progress", tasks: [] },
    { id: "done", title: "Done", tasks: [] },
  ],
};

const kanbanSlice = createSlice({
  name: "kanban",
  initialState,
  reducers: {
    setKanbanState: (state, action: PayloadAction<KanbanState>) => {
      return action.payload;
    },
    addColumn: (
      state,
      action: PayloadAction<{ id: string; title: string }>
    ) => {
      state.columns.push({
        id: action.payload.id,
        title: action.payload.title,
        tasks: [],
      });
    },
    removeColumn: (state, action: PayloadAction<string>) => {
      state.columns = state.columns.filter((col) => col.id !== action.payload);
    },

    removeTask: (
      state,
      action: PayloadAction<{ columnId: string; taskId: string }>
    ) => {
      const column = state.columns.find(
        (column) => column.id === action.payload.columnId
      );

      if (column)
        column.tasks.filter((task) => task.id !== action.payload.taskId);
    },
    addTask: (
      state,
      action: PayloadAction<{ columnId: string; title: string }>
    ) => {
      const column = state.columns.find(
        (column) => column.id === action.payload.columnId
      );
      if (column)
        column.tasks.push({
          id: crypto.randomUUID(),
          title: action.payload.title,
        });
    },
  },
});

export const { addColumn, removeTask, removeColumn, addTask, setKanbanState } =
  kanbanSlice.actions;
export const selectColumn = (state: RootState) => state.kanban.columns;

export default kanbanSlice.reducer;
