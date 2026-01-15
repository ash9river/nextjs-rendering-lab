import { NextResponse } from "next/server";

export async function GET(_: Request, { params }: { params: { id: string } }) {
  return NextResponse.json({
    id: params.id,
    title: `Post ${params.id}`,
    content: "이 페이지는 요청마다 서버에서 렌더링됩니다.",
  });
}
