"use client";

import { Row, Col, Card, Typography, Skeleton } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import styled from "styled-components";
import { theme } from "@/lib/theme";
import { formatPercent } from "@/lib/utils";
import { useMarketIndices } from "../hooks/useMarketIndices";
import { useRealtimePrice } from "../hooks/useRealtimePrice";
import type { MarketIndex } from "@/types/stock";

const { Text, Title } = Typography;

const IndexCard = styled(Card)`
  .ant-card-body {
    padding: ${theme.spacing.lg} ${theme.spacing.xl};
  }
`;

const IndexLabel = styled(Text)`
  font-size: ${theme.font.sizeXs};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const IndexRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: ${theme.spacing.sm};
  margin-top: ${theme.spacing.xs};
`;

const IndexChange = styled(Text)<{ $positive: boolean }>`
  color: ${({ $positive }) => ($positive ? theme.color.positive : theme.color.negative)};
  font-weight: ${theme.font.weightMedium};
`;

const FlashValue = styled(Title)<{ $flash: "up" | "down" | null }>`
  margin: 0 !important;
  transition: color 0.3s ease;
  color: ${({ $flash }) =>
    $flash === "up"
      ? theme.color.positive
      : $flash === "down"
      ? theme.color.negative
      : "inherit"} !important;
`;

const IndexItem = ({ idx }: { idx: MarketIndex }) => {
  const { price, flash } = useRealtimePrice(idx.symbol, idx.value);
  const displayValue = price ?? idx.value;
  const positive = idx.changePercent >= 0;

  return (
    <IndexCard size="small">
      <IndexLabel type="secondary">{idx.name}</IndexLabel>
      <IndexRow>
        <FlashValue level={4} $flash={flash}>
          {(displayValue ?? 0).toLocaleString()}
        </FlashValue>
        <IndexChange $positive={positive}>
          {positive ? <ArrowUpOutlined /> : <ArrowDownOutlined />}{" "}
          {formatPercent(idx.changePercent)}
        </IndexChange>
      </IndexRow>
    </IndexCard>
  );
};

const MarketIndices = () => {
  const { indices, isLoading } = useMarketIndices();

  if (isLoading) return <Skeleton active paragraph={{ rows: 1 }} />;

  return (
    <Row gutter={16}>
      {indices.map((idx) => (
        <Col key={idx.symbol} xs={24} sm={12} lg={6}>
          <IndexItem idx={idx} />
        </Col>
      ))}
    </Row>
  );
};

export default MarketIndices;
