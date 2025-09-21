import React from "react";
import styled from "styled-components";

function BreadCrumbsWrapper({ children }) {
  return (
    <nav aria-label="Breadcrumb">
      <BreadcrumbList>{children}</BreadcrumbList>
    </nav>
  );
}

function Crumb({ href, children }) {
  return (
    <CrumbWrapper>
      <CrumbLink href={href}>{children}</CrumbLink>
    </CrumbWrapper>
  );
}

const BreadcrumbList = styled.ol`
  padding: 0;
  margin: 0;
  list-style-type: none;
`;

const CrumbWrapper = styled.li`
  display: inline;
  --spacing: 12px;

  &:not(:first-of-type) {
    margin-left: var(--spacing);

    &::before {
      content: "/";
      opacity: 0.25;
      margin-right: var(--spacing);
    }
  }
`;

const CrumbLink = styled.a`
  text-decoration: none;
  color: inherit;

  &:hover {
    text-decoration: underline;
  }
`;

const BreadCrumbs = () => {
  return (
    <BreadCrumbsWrapper>
      <Crumb href="/">Home</Crumb>
      <Crumb href="/living">Living</Crumb>
      <Crumb href="/couches">Couches</Crumb>
    </BreadCrumbsWrapper>
  );
};

export default BreadCrumbs;
