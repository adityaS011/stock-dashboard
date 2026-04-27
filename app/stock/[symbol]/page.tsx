import type { FC } from "react";

interface StockPageProps {
  params: { symbol: string };
}

const StockPage: FC<StockPageProps> = ({ params }) => {
  return <div />;
};

export default StockPage;
