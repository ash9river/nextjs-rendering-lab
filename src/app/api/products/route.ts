import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    [
      { id: 1, name: "Keyboard", price: 100 },
      { id: 2, name: "Mouse", price: 50 },
    ],
    {
      headers: {
        "Cache-Control": "s-maxage=10, stale-while-revalidate=30",
      },
    }
  );
}
