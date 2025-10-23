import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ModeState = {
  darkMode: boolean;
};

const initialState: ModeState = {
  darkMode: false,
};

const modeSlice = createSlice({
  name: "mode",
  initialState,
  reducers: {
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    setDarkMode(state, action: PayloadAction<boolean>) {
      state.darkMode = action.payload;
    },
  },
});

export const { toggleDarkMode, setDarkMode } = modeSlice.actions;
export default modeSlice.reducer;
