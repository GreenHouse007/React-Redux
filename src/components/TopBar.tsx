import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../app/store";

const TopBar: React.FC = () => {
  const theme = useSelector((state: RootState) => state.theme.currentTheme);

  // Choose palette based on theme
  let style = {};
  switch (theme) {
    case 1:
      style = { backgroundColor: "#FFCDD2", color: "#B71C1C" };
      break;
    case 2:
      style = { backgroundColor: "#C8E6C9", color: "#1B5E20" };
      break;
    case 3:
      style = { backgroundColor: "#BBDEFB", color: "#0D47A1" };
      break;
    default:
      style = { backgroundColor: "#eeeeee", color: "#333" };
  }

  return (
    <div className="topbar" style={style}>
      <h1>Redux Demo App</h1>
    </div>
  );
};

export default TopBar;
