import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../app/store";
import { toggleDarkMode } from "../features/mode/modeSlice";

const ModePanel: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const darkMode = useSelector((state: RootState) => state.mode.darkMode);

  return (
    <div className="toggle-panel">
      <h2>Hide in the dark or reach for the light.</h2>
      <label className="toggle">
        <span>{darkMode ? "Dark" : "Light"}</span>
        <input
          type="checkbox"
          checked={darkMode}
          onChange={() => dispatch(toggleDarkMode())}
          aria-label="Toggle dark mode"
        />
      </label>
    </div>
  );
};

export default ModePanel;
