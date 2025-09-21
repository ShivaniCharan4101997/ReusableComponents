import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
    *, *::before, *::after {
    box-sizing: border-box;
  }
  html {
    font-size: 1.125rem;
  }
  body {
    background-color: hsl(0deg 0% 95%);
  }
:root {
  --primary-color: #4caf50;
  --primary-hover: #45a049;
  --secondary-color: #2196F3;
  --secondary-hover: #0b7dda;
  --success-color: #4caf50;
  --success-hover: #45a049;
  --danger-color: #f44336;
  --danger-hover: #d32f2f;
  --warning-color: #ff9800;
  --warning-hover: #e68a00;
  --info-color: #2196F3;
  --info-hover: #0b7dda;
  --light-color: #f1f1f1;
  --light-hover: #e2e2e2;
  --dark-color: #333;
  --dark-hover: #222;
  
  --padding-small: 8px 16px;
  --padding-medium: 12px 24px;
  --padding-large: 16px 32px;
  
  --font-small: 14px;
  --font-medium: 16px;
  --font-large: 18px;
  
  --border-radius: 4px;
  --transition: all 0.2s ease;

`;

export default GlobalStyle;
