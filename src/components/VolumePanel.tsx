import React, { useEffect, useRef } from "react";
import megamix from "../music/megamix.mp3";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../app/store";
import { play, stop, setVolume } from "../features/volume/volumeSlice";

const VolumePanel: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { playing, volume } = useSelector((state: RootState) => state.volume);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) {
      // Use the imported asset so the bundler resolves the correct URL
      audioRef.current = new Audio(megamix);
      audioRef.current.loop = true;
    }
    if (playing) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [playing]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100; // convert to [0,1]
    }
  }, [volume]);

  return (
    <div className="toggle-panel">
      <h2>How loud is your party?</h2>
      <div className="row">
        <button className="pill" onClick={() => dispatch(play())}>
          Play
        </button>
        <button className="pill" onClick={() => dispatch(stop())}>
          Stop
        </button>
      </div>
      <div className="slider-wrap">
        <input
          className="slider"
          type="range"
          min={0}
          max={100}
          value={volume}
          onChange={(e) => dispatch(setVolume(Number(e.target.value)))}
          aria-label="Volume"
        />
        <span>{volume}</span>
      </div>
    </div>
  );
};

export default VolumePanel;
