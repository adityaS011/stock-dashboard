"use client";

import { Layout, Menu } from "antd";
import {
  HomeOutlined,
  StarOutlined,
  PieChartOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { usePathname, useRouter } from "next/navigation";
import styled from "styled-components";
import { theme } from "@/lib/theme";

const Logo = styled.div`
  height: ${theme.layout.headerHeight}px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${theme.font.sizeXl};
  font-weight: ${theme.font.weightBold};
  color: ${theme.color.cardBg};
  letter-spacing: 0.5px;
`;

const menuItems = [
  { key: "/home",      icon: <HomeOutlined />,       label: "Home" },
  { key: "/markets",   icon: <BarChartOutlined />,    label: "Markets" },
  { key: "/watchlist", icon: <StarOutlined />,         label: "Watchlist" },
  { key: "/portfolio", icon: <PieChartOutlined />,    label: "Portfolio" },
];

const Sidebar = () => {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <Layout.Sider width={theme.layout.siderWidth} theme="dark">
      <Logo>StockApp</Logo>
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[pathname]}
        items={menuItems}
        onClick={({ key }) => router.push(key)}
      />
    </Layout.Sider>
  );
};

export default Sidebar;
