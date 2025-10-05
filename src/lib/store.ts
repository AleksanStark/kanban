import { configureStore } from "@reduxjs/toolkit";

import counterReducer from "./features/counterSlice";
import kanbanReducer from "./features/kanbanSlice";
export const makeStore = () => {
  return configureStore({
    reducer: {
      counter: counterReducer,
      kanban: kanbanReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;

export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
