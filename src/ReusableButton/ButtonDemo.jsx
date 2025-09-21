// ButtonDemo.jsx
import React, { useState } from "react";
import Button from "./Button";
import styled from "styled-components";

// Main wrapper
const WrapperContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;

// Heading
const ButtonDemoHeading = styled.div`
  text-align: center;
  color: #2c3e50;
  margin-bottom: 40px;
`;

// Demo section box
const DemoSection = styled.div`
  margin-bottom: 40px;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
`;

// Section headings
const DemoSectionh2 = styled.h2`
  color: #34495e;
  margin-top: 0;
  border-bottom: 1px solid #ddd;
  padding-bottom: 10px;
`;

const DemoSectionh3 = styled.h3`
  color: #7f8c8d;
  margin-top: 20px;
`;

// Responsive button group
const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;

    & > * {
      width: 100%;
    }
  }
`;

const ButtonDemo = () => {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    console.log("Button clicked!");
  };

  const handleAsyncClick = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  return (
    <WrapperContainer>
      <ButtonDemoHeading>Reusable Button Component</ButtonDemoHeading>

      <DemoSection>
        <DemoSectionh2>Variants</DemoSectionh2>
        <ButtonGroup>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="success">Success</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="warning">Warning</Button>
          <Button variant="info">Info</Button>
          <Button variant="light">Light</Button>
          <Button variant="dark">Dark</Button>
        </ButtonGroup>

        <DemoSectionh3>Outline Variants</DemoSectionh3>
        <ButtonGroup>
          <Button variant="outline-primary">Outline Primary</Button>
          <Button variant="outline-secondary">Outline Secondary</Button>
        </ButtonGroup>
      </DemoSection>

      <DemoSection>
        <DemoSectionh2>Sizes</DemoSectionh2>
        <ButtonGroup>
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
        </ButtonGroup>
      </DemoSection>

      <DemoSection>
        <DemoSectionh2>States</DemoSectionh2>
        <ButtonGroup>
          <Button disabled>Disabled</Button>
          <Button isLoading={isLoading} onClick={handleAsyncClick}>
            {isLoading ? "Loading..." : "Click to Load"}
          </Button>
          <Button fullWidth>Full Width Button</Button>
        </ButtonGroup>
      </DemoSection>

      <DemoSection>
        <DemoSectionh2>With Icons (using emoji for demo)</DemoSectionh2>
        <ButtonGroup>
          <Button variant="primary">
            <span style={{ marginRight: "8px" }}>👍</span> Like
          </Button>
          <Button variant="danger">
            <span style={{ marginRight: "8px" }}>🗑️</span> Delete
          </Button>
          <Button variant="success">
            <span style={{ marginRight: "8px" }}>➕</span> Add New
          </Button>
        </ButtonGroup>
      </DemoSection>

      <DemoSection>
        <DemoSectionh2>Real World Examples</DemoSectionh2>
        <ButtonGroup>
          <Button variant="primary" size="large" onClick={handleClick}>
            Sign Up Now
          </Button>
          <Button variant="outline-secondary" onClick={handleClick}>
            Learn More
          </Button>
          <Button variant="danger" size="small" onClick={handleClick}>
            Delete Account
          </Button>
        </ButtonGroup>
      </DemoSection>
    </WrapperContainer>
  );
};

export default ButtonDemo;
