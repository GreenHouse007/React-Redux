// store.ts
import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "../features/theme/themeSlice";
import modeReducer from "../features/mode/modeSlice";
import volumeReducer from "../features/volume/volumeSlice";
import counterReducer from "../features/counter/counterSlice";

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    mode: modeReducer,
    volume: volumeReducer,
    counter: counterReducer,
  },
  // you can add middleware or devTools config here if desired
});

// Export types for useSelector / dispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
