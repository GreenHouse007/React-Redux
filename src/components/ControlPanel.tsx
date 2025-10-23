import React, { useState } from "react";
import ThemePanel from "./ThemePanel";
import ModePanel from "./ModePanel";
import VolumePanel from "./VolumePanel";
import CounterPanel from "./CounterPanel";

type Panel = "theme" | "mode" | "volume" | "counter";

const ControlPanel: React.FC = () => {
  const [active, setActive] = useState<Panel>("theme");

  return (
    <div>
      <div className="tab-row" role="tablist" aria-label="Demo sections">
        {(["theme", "mode", "volume", "counter"] as Panel[]).map((p) => (
          <button
            key={p}
            className="tab-btn"
            role="tab"
            aria-selected={active === p}
            //aria-pressed={active === p}
            onClick={() => setActive(p)}
          >
            {p[0].toUpperCase() + p.slice(1)}
          </button>
        ))}
      </div>

      <div className="panel">
        {active === "theme" && <ThemePanel />}
        {active === "mode" && <ModePanel />}
        {active === "volume" && <VolumePanel />}
        {active === "counter" && <CounterPanel />}
      </div>
    </div>
  );
};

export default ControlPanel;
