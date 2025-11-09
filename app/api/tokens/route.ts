import { NextResponse } from "next/server";
import data from "@/data/tokens.json";

export async function GET() {
  // Simulate network delay a bit for skeleton to show
  await new Promise((r) => setTimeout(r, 250));
  return NextResponse.json(data);
}
