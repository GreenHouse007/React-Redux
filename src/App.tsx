import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "./app/store";
import TopBar from "./components/TopBar";
import ControlPanel from "./components/ControlPanel";
import "./App.css";

const App: React.FC = () => {
  const darkMode = useSelector((state: RootState) => state.mode.darkMode);

  const appStyle = {
    backgroundColor: darkMode ? "#121212" : "#ffffff",
    color: darkMode ? "#ffffff" : "#000000",
    minHeight: "100vh",
    padding: "20px",
  };

  return (
    <div style={appStyle}>
      <TopBar />
      <ControlPanel />
    </div>
  );
};

export default App;
