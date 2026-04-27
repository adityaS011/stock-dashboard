"use client";

import { Row, Col } from "antd";
import MarketIndices from "@/app/modules/stocks/components/MarketIndices";
import PortfolioSnapshot from "@/app/modules/portfolio/components/PortfolioSnapshot";
import TopMovers from "@/app/modules/stocks/components/TopMovers";
import WatchlistPreview from "@/app/modules/watchlist/components/WatchlistPreview";

const HomePage = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <MarketIndices />
      <Row gutter={16}>
        <Col xs={24} lg={10}>
          <PortfolioSnapshot />
        </Col>
        <Col xs={24} lg={14}>
          <TopMovers />
        </Col>
      </Row>
      <WatchlistPreview />
    </div>
  );
};

export default HomePage;
