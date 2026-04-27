"use client";

import { Layout } from "antd";
import { usePathname } from "next/navigation";
import styled from "styled-components";
import { theme } from "@/lib/theme";

const StyledHeader = styled(Layout.Header)`
  background: ${theme.color.headerBg};
  padding: 0 ${theme.spacing.xxl};
  border-bottom: 1px solid ${theme.color.border};
  display: flex;
  align-items: center;
`;

const PageTitle = styled.span`
  font-size: ${theme.font.sizeLg};
  font-weight: ${theme.font.weightMedium};
`;

const PAGE_TITLES: Record<string, string> = {
  "/home":      "Home",
  "/markets":   "Markets",
  "/watchlist": "Watchlist",
  "/portfolio": "Portfolio",
};

const Header = () => {
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] ?? "Stock App";

  return (
    <StyledHeader>
      <PageTitle>{title}</PageTitle>
    </StyledHeader>
  );
};

export default Header;
