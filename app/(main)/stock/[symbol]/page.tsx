"use client";

interface StockPageProps {
  params: { symbol: string };
}

const StockPage = ({ params }: StockPageProps) => {
  return <p>{params.symbol} detail here</p>;
};

export default StockPage;
