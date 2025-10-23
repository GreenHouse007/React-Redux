import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../app/store";
import { setTheme } from "../features/theme/themeSlice";

const ThemePanel: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const currentTheme = useSelector(
    (state: RootState) => state.theme.currentTheme
  );

  return (
    <div>
      <h2>Select a theme from the options below:</h2>
      <div className="row">
        {[1, 2, 3].map((n) => (
          <button
            key={n}
            onClick={() => dispatch(setTheme(n as 1 | 2 | 3))}
            className={`circle-btn ${currentTheme === n ? "active" : ""}`}
            aria-pressed={currentTheme === n}
            aria-label={`Set theme ${n}`}
            title={`Theme ${n}`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ThemePanel;
