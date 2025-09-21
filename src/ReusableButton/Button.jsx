import React from "react";
import styled, { css, keyframes } from "styled-components";
import GlobalStyled from "./GlobalStyled";

// Spinner animation
const spin = keyframes`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`;

// Base button
const ButtonVariant = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  border-radius: var(--border-radius);
  cursor: pointer;
  font-weight: 500;
  text-align: center;
  text-decoration: none;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
  font-family: inherit;
  line-height: 1.4;

  ${({ fullWidth }) =>
    fullWidth &&
    css`
      width: 100%;
    `}

  ${({ size }) =>
    size === "small" &&
    css`
      padding: var(--padding-small);
      font-size: var(--font-small);
    `}
  ${({ size }) =>
    size === "medium" &&
    css`
      padding: var(--padding-medium);
      font-size: var(--font-medium);
    `}
  ${({ size }) =>
    size === "large" &&
    css`
      padding: var(--padding-large);
      font-size: var(--font-large);
    `}

  ${({ disabled }) =>
    disabled &&
    css`
      opacity: 0.6;
      cursor: not-allowed;
    `}

  /* Variants */
  ${({ variant }) =>
    variant === "primary" &&
    css`
      background-color: var(--primary-color);
      color: white;
      &:hover:not(:disabled) {
        background-color: var(--primary-hover);
      }
    `}

  ${({ variant }) =>
    variant === "secondary" &&
    css`
      background-color: var(--secondary-color);
      color: white;
      &:hover:not(:disabled) {
        background-color: var(--secondary-hover);
      }
    `}

  ${({ variant }) =>
    variant === "success" &&
    css`
      background-color: var(--success-color);
      color: white;
      &:hover:not(:disabled) {
        background-color: var(--success-hover);
      }
    `}

  ${({ variant }) =>
    variant === "danger" &&
    css`
      background-color: var(--danger-color);
      color: white;
      &:hover:not(:disabled) {
        background-color: var(--danger-hover);
      }
    `}

  ${({ variant }) =>
    variant === "warning" &&
    css`
      background-color: var(--warning-color);
      color: white;
      &:hover:not(:disabled) {
        background-color: var(--warning-hover);
      }
    `}

  ${({ variant }) =>
    variant === "info" &&
    css`
      background-color: var(--info-color);
      color: white;
      &:hover:not(:disabled) {
        background-color: var(--info-hover);
      }
    `}

  ${({ variant }) =>
    variant === "light" &&
    css`
      background-color: var(--light-color);
      color: #333;
      &:hover:not(:disabled) {
        background-color: var(--light-hover);
      }
    `}

  ${({ variant }) =>
    variant === "dark" &&
    css`
      background-color: var(--dark-color);
      color: white;
      &:hover:not(:disabled) {
        background-color: var(--dark-hover);
      }
    `}

  /* Outline Variants */
  ${({ variant }) =>
    variant === "outline-primary" &&
    css`
      background-color: transparent;
      color: var(--primary-color);
      border: 2px solid var(--primary-color);
      &:hover:not(:disabled) {
        background-color: var(--primary-color);
        color: white;
      }
    `}

  ${({ variant }) =>
    variant === "outline-secondary" &&
    css`
      background-color: transparent;
      color: var(--secondary-color);
      border: 2px solid var(--secondary-color);
      &:hover:not(:disabled) {
        background-color: var(--secondary-color);
        color: white;
      }
    `}
`;

// Spinner inside button
const Spinner = styled.span`
  width: 16px;
  height: 16px;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
  margin-right: 8px;
`;

const ButtonContent = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Button = ({
  size = "medium",
  variant = "primary",
  children,
  onClick,
  disabled = false,
  isLoading = false,
  fullWidth = false,
  type = "button",
  ...props
}) => {
  const handleClick = (e) => {
    if (!disabled && !isLoading && onClick) {
      onClick?.(e);
    }
  };

  return (
    <>
      <ButtonVariant
        type={type}
        onClick={handleClick}
        disabled={disabled || isLoading}
        aria-disabled={disabled || isLoading}
        size={size}
        variant={variant}
        fullWidth={fullWidth}
        {...props}
      >
        {isLoading && <Spinner />}
        <ButtonContent>{children}</ButtonContent>
      </ButtonVariant>
      <GlobalStyled />
    </>
  );
};

export default Button;
