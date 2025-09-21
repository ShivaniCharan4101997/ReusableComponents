import React from "react";
import ProgressBar from "./ProgressBar";
import styled from "styled-components";

const sizes = {
  sm: "12",
  md: "24",
  lg: "32",
};

const Controls = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
  margin-bottom: 3rem;
  padding: 1rem;
  border-radius: 8px;
  background: #f9fafb;
`;

const ControlGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
`;

const ProgressBarDemo = () => {
  const [size, setSize] = React.useState("md");
  const [progress, setProgress] = React.useState(50);
  const [color, setColor] = React.useState("#2563eb");
  const [showPercentage, setShowPercentage] = React.useState(true);
  const [striped, setStriped] = React.useState(false);
  const [animated, setAnimated] = React.useState(false);

  return (
    <div>
      <ProgressBar
        value={progress}
        size={sizes[size]}
        color={color}
        showPercentage={showPercentage}
        striped={striped}
        animated={animated}
      />

      <Controls>
        <ControlGroup>
          <label htmlFor="progress">Progress:</label>
          <input
            type="range"
            id="progress"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
          />
          <span>{progress}%</span>
        </ControlGroup>

        <ControlGroup>
          <label htmlFor="size">Size:</label>
          <select
            id="size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            <option value="sm">Small</option>
            <option value="md">Medium</option>
            <option value="lg">Large</option>
          </select>
        </ControlGroup>

        <ControlGroup>
          <label htmlFor="color">Color:</label>
          <input
            type="color"
            id="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </ControlGroup>

        <ControlGroup>
          <label>
            <input
              type="checkbox"
              checked={showPercentage}
              onChange={(e) => setShowPercentage(e.target.checked)}
            />
            Show Percentage
          </label>
        </ControlGroup>

        <ControlGroup>
          <label>
            <input
              type="checkbox"
              checked={striped}
              onChange={(e) => setStriped(e.target.checked)}
            />
            Striped
          </label>
        </ControlGroup>

        <ControlGroup>
          <label>
            <input
              type="checkbox"
              checked={animated}
              onChange={(e) => setAnimated(e.target.checked)}
            />
            Animated
          </label>
        </ControlGroup>
      </Controls>
    </div>
  );
};

export default ProgressBarDemo;
