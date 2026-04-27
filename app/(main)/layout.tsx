"use client";

import { Layout } from "antd";
import styled from "styled-components";
import { theme } from "@/lib/theme";
import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import { WebSocketProvider } from "../providers/WebSocketProvider";

const PageContent = styled(Layout.Content)`
  padding: ${theme.spacing.xxl};
  background: ${theme.color.pageBg};
  min-height: calc(100vh - ${theme.layout.headerHeight}px);
`;

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <WebSocketProvider>
      <Layout style={{ minHeight: "100vh" }}>
        <Sidebar />
        <Layout>
          <Header />
          <PageContent>{children}</PageContent>
        </Layout>
      </Layout>
    </WebSocketProvider>
  );
};

export default MainLayout;
