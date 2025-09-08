import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const auth = req.headers.get("authorization") || req.headers.get("Authorization");
  const r = await fetch("http://127.0.0.1:8000/api/auth/me", {
    method: "GET",
    headers: auth ? { Authorization: auth } : {},
  });
  const data = await r.json().catch(() => ({}));
  return NextResponse.json(data, { status: r.status });
}
