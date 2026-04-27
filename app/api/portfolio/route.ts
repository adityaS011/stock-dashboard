import { NextResponse } from "next/server";
import { MOCK_HOLDINGS } from "@/lib/mocks/portfolio.mock";

// GET /api/portfolio
// Returns all holdings with current value and gain/loss
// Response: { holdings: Holding[] }
export async function GET() {
  return NextResponse.json({ data: { holdings: MOCK_HOLDINGS }, error: null });
}
