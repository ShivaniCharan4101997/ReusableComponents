import React from "react";
import styled, { keyframes, css } from "styled-components";

// stripe animation
const stripeAnimation = keyframes`
  0% { background-position: 0 0; }
  100% { background-position: 40px 0; }
`;

const ProgressBarContainer = styled.div`
  width: 100%;
  background-color: #eee;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.2);
  height: ${({ size }) => (typeof size === "number" ? `${size}px` : size)};
`;

const ProgressBarFill = styled.div`
  height: 100%;
  width: ${({ value }) => value}%;
  background-color: ${({ color }) => color};
  border-radius: 8px;
  transition: ${({ animated }) => (animated ? "width 0.4s ease" : "none")};
  display: flex;
  align-items: center;
  justify-content: flex-end;
  font-size: 12px;
  font-weight: 600;
  color: #fff;
  padding-right: 6px;

  ${({ striped }) =>
    striped &&
    css`
      background-image: linear-gradient(
        45deg,
        rgba(255, 255, 255, 0.2) 25%,
        transparent 25%,
        transparent 50%,
        rgba(255, 255, 255, 0.2) 50%,
        rgba(255, 255, 255, 0.2) 75%,
        transparent 75%,
        transparent
      );
      background-size: 40px 40px;
    `}

  ${({ striped, animated }) =>
    striped &&
    animated &&
    css`
      animation: ${stripeAnimation} 1s linear infinite;
    `}
`;

const ProgressBar = ({
  value = 0,
  size = "medium", // "small" | "medium" | "large"
  color = "#2563eb",
  showPercentage,
  striped = false,
  animated = false,
}) => {
  const normalizedValue = Math.min(100, Math.max(0, value));

  return (
    <ProgressBarContainer
      size={size}
      aria-valuenow={normalizedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      role="progressbar"
    >
      <ProgressBarFill
        value={normalizedValue}
        color={color}
        striped={striped}
        animated={animated}
      >
        {showPercentage && `${normalizedValue}%`}
      </ProgressBarFill>
    </ProgressBarContainer>
  );
};

export default ProgressBar;
