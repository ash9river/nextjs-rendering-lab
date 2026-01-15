import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  const ck = await cookies();
  const user = ck.get("user")?.value ?? "guest";

  return NextResponse.json({
    name: user,
    role: user === "admin" ? "ADMIN" : "USER",
  });
}
