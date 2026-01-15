import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json([
    { id: 1, title: "Server Component 이해하기" },
    { id: 2, title: "Client Component는 언제 필요한가" },
    { id: 3, title: "Next.js App Router 구조" },
  ]);
}
