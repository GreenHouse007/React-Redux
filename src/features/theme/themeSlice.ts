import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ThemeState = {
  currentTheme: 1 | 2 | 3;
};

const initialState: ThemeState = {
  currentTheme: 1,
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<1 | 2 | 3>) {
      state.currentTheme = action.payload;
    },
  },
});

export const { setTheme } = themeSlice.actions;
export default themeSlice.reducer;
