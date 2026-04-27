"use client";

import { Card, Table, Tag, Typography, Divider, Skeleton } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined, RiseOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import styled from "styled-components";
import { theme } from "@/lib/theme";
import { formatCurrency, formatPercent } from "@/lib/utils";
import { useTopMovers } from "../hooks/useTopMovers";
import type { StockQuote } from "@/types/stock";

const { Text } = Typography;

const MoversCard = styled(Card)`
  height: 100%;
`;

const SectionLabel = styled(Text)`
  font-size: ${theme.font.sizeSm};
  text-transform: uppercase;
  letter-spacing: 1px;
`;

const SectionDivider = styled(Divider)`
  margin: ${theme.spacing.md} 0;
`;

const StyledTable = styled(Table<StockQuote>)`
  margin-top: ${theme.spacing.sm};
` as typeof Table<StockQuote>;

const columns: ColumnsType<StockQuote> = [
  {
    title: "Symbol",
    dataIndex: "symbol",
    key: "symbol",
    render: (s: string) => <Text strong>{s}</Text>,
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    render: (p: number) => formatCurrency(p),
  },
  {
    title: "Change",
    dataIndex: "changePercent",
    key: "changePercent",
    render: (pct: number) => (
      <Tag
        color={pct >= 0 ? "success" : "error"}
        icon={pct >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
      >
        {formatPercent(pct)}
      </Tag>
    ),
  },
];

const MoversTable = ({ data, label }: { data: StockQuote[]; label: string }) => (
  <>
    <SectionLabel type="secondary">{label}</SectionLabel>
    <StyledTable dataSource={data} columns={columns} rowKey="symbol" pagination={false} size="small" />
  </>
);

const TopMovers = () => {
  const { gainers, losers, isLoading } = useTopMovers();

  return (
    <MoversCard title={<><RiseOutlined /> Top Movers</>}>
      {isLoading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <>
          <MoversTable data={gainers} label="Gainers" />
          <SectionDivider />
          <MoversTable data={losers} label="Losers" />
        </>
      )}
    </MoversCard>
  );
};

export default TopMovers;
