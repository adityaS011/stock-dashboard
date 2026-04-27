import { NextResponse } from "next/server";
import { MOCK_PORTFOLIO_SUMMARY } from "@/lib/mocks/portfolio.mock";

// GET /api/portfolio/summary
// Returns aggregated portfolio stats (total value, gain/loss, day change)
// Response: PortfolioSummary
export async function GET() {
  return NextResponse.json({ data: MOCK_PORTFOLIO_SUMMARY, error: null });
}
