"use client";

import { Card, Statistic, Row, Col, Divider, Skeleton } from "antd";
import styled from "styled-components";
import { theme } from "@/lib/theme";
import { usePortfolioSummary } from "../hooks/usePortfolioSummary";

const SnapshotCard = styled(Card)`
  height: 100%;
`;

const TotalValueStatistic = styled(Statistic)`
  .ant-statistic-content-value {
    font-size: 28px;
    font-weight: ${theme.font.weightBold};
  }
`;

const SubStatistic = styled(Statistic)<{ $positive: boolean }>`
  .ant-statistic-content-value {
    font-size: ${theme.font.sizeLg};
    color: ${({ $positive }) => ($positive ? theme.color.positive : theme.color.negative)};
  }
`;

const SectionDivider = styled(Divider)`
  margin: ${theme.spacing.md} 0;
`;

const PortfolioSnapshot = () => {
  const { summary, isLoading } = usePortfolioSummary();

  return (
    <SnapshotCard title="Portfolio" extra={<a href="/portfolio">View all</a>}>
      {isLoading || !summary ? (
        <Skeleton active paragraph={{ rows: 3 }} />
      ) : (
        <>
          <TotalValueStatistic title="Total Value" value={summary.totalValue} precision={2} prefix="$" />
          <SectionDivider />
          <Row gutter={16}>
            <Col span={12}>
              <SubStatistic
                $positive={summary.dayChange >= 0}
                title="Day Change"
                value={Math.abs(summary.dayChange)}
                precision={2}
                prefix={summary.dayChange >= 0 ? "+$" : "-$"}
              />
            </Col>
            <Col span={12}>
              <SubStatistic
                $positive={summary.totalGainLossPercent >= 0}
                title="Total Return"
                value={summary.totalGainLossPercent}
                precision={2}
                suffix="%"
                prefix={summary.totalGainLossPercent >= 0 ? "+" : ""}
              />
            </Col>
          </Row>
        </>
      )}
    </SnapshotCard>
  );
};

export default PortfolioSnapshot;
