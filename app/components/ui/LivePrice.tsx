"use client";

import styled, { keyframes, css } from "styled-components";
import { theme } from "@/lib/theme";
import { formatCurrency } from "@/lib/utils";
import type { FlashDirection } from "@/app/modules/stocks/hooks/useRealtimePrice";

const flashUp = keyframes`
  0%   { background-color: ${theme.color.positive}22; }
  100% { background-color: transparent; }
`;

const flashDown = keyframes`
  0%   { background-color: ${theme.color.negative}22; }
  100% { background-color: transparent; }
`;

const PriceWrapper = styled.span<{ $flash: FlashDirection }>`
  display: inline-block;
  padding: 2px 6px;
  border-radius: 4px;
  font-weight: ${theme.font.weightMedium};
  transition: color 0.2s ease;

  ${({ $flash }) =>
    $flash === "up" &&
    css`animation: ${flashUp} 0.8s ease-out forwards;`}

  ${({ $flash }) =>
    $flash === "down" &&
    css`animation: ${flashDown} 0.8s ease-out forwards;`}
`;

const LiveDot = styled.span<{ $live: boolean }>`
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  margin-right: 4px;
  background-color: ${({ $live }) => ($live ? theme.color.positive : theme.color.textSecondary)};
  opacity: ${({ $live }) => ($live ? 1 : 0.4)};
`;

interface LivePriceProps {
  price: number | null;
  flash: FlashDirection;
  isLive: boolean;
  showDot?: boolean;
}

const LivePrice = ({ price, flash, isLive, showDot = false }: LivePriceProps) => {
  return (
    <span>
      {showDot && <LiveDot $live={isLive} />}
      <PriceWrapper $flash={flash}>
        {price != null ? formatCurrency(price) : "—"}
      </PriceWrapper>
    </span>
  );
};

export default LivePrice;
