import type { FC, ReactNode } from "react";

interface TableProps {
  children: ReactNode;
}

const Table: FC<TableProps> = ({ children }) => {
  return <table>{children}</table>;
};

export default Table;
