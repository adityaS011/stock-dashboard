"use client";

import { Card, Table, Typography, Skeleton } from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import styled from "styled-components";
import { theme } from "@/lib/theme";
import { formatPercent } from "@/lib/utils";
import { useWatchlistPreview } from "../hooks/useWatchlistPreview";
import { useRealtimePrice } from "@/app/modules/stocks/hooks/useRealtimePrice";
import LivePrice from "@/app/components/ui/LivePrice";
import type { StockQuote } from "@/types/stock";

const { Text } = Typography;

const ChangeText = styled(Text)<{ $positive: boolean }>`
  color: ${({ $positive }) => ($positive ? theme.color.positive : theme.color.negative)};
  font-weight: ${theme.font.weightMedium};
`;

const LivePriceCell = ({ symbol, initialPrice }: { symbol: string; initialPrice: number }) => {
  const { price, flash, isLive } = useRealtimePrice(symbol, initialPrice);
  return <LivePrice price={price} flash={flash} isLive={isLive} showDot />;
};

const columns: ColumnsType<StockQuote> = [
  {
    title: "Symbol",
    dataIndex: "symbol",
    key: "symbol",
    render: (s: string) => <Text strong>{s}</Text>,
  },
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
    render: (n: string) => <Text type="secondary">{n}</Text>,
  },
  {
    title: "Price",
    dataIndex: "symbol",
    key: "price",
    render: (symbol: string, row: StockQuote) => (
      <LivePriceCell symbol={symbol} initialPrice={row.price} />
    ),
  },
  {
    title: "Change",
    dataIndex: "changePercent",
    key: "changePercent",
    render: (pct: number) => (
      <ChangeText $positive={pct >= 0}>
        {pct >= 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {formatPercent(pct)}
      </ChangeText>
    ),
  },
];

const WatchlistPreview = () => {
  const { quotes, isLoading } = useWatchlistPreview();

  return (
    <Card title="Watchlist" extra={<a href="/watchlist">View all</a>}>
      {isLoading ? (
        <Skeleton active paragraph={{ rows: 3 }} />
      ) : (
        <Table dataSource={quotes} columns={columns} rowKey="symbol" pagination={false} size="small" />
      )}
    </Card>
  );
};

export default WatchlistPreview;
