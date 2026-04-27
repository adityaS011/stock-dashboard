export const theme = {
  color: {
    positive: "#3f8600",
    negative: "#cf1322",
    textSecondary: "#8c8c8c",
    border: "#f0f0f0",
    pageBg: "#f5f5f5",
    cardBg: "#ffffff",
    siderBg: "#001529",
    headerBg: "#ffffff",
  },
  font: {
    sizeXs: "11px",
    sizeSm: "12px",
    sizeMd: "14px",
    sizeLg: "16px",
    sizeXl: "18px",
    weightMedium: 500,
    weightBold: 700,
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "20px",
    xxl: "24px",
  },
  layout: {
    siderWidth: 220,
    headerHeight: 64,
  },
} as const;

export const changeColor = (n: number) =>
  n >= 0 ? theme.color.positive : theme.color.negative;
