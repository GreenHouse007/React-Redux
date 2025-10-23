import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type VolumeState = {
  playing: boolean;
  volume: number; // maybe between 0 and 1, or 0 and 100
};

const initialState: VolumeState = {
  playing: false,
  volume: 50,
};

const volumeSlice = createSlice({
  name: "volume",
  initialState,
  reducers: {
    play(state) {
      state.playing = true;
    },
    stop(state) {
      state.playing = false;
    },
    setVolume(state, action: PayloadAction<number>) {
      state.volume = action.payload;
    },
  },
});

export const { play, stop, setVolume } = volumeSlice.actions;
export default volumeSlice.reducer;
