import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    user: {
      id: 1,
      username: "admin",
      role: "Admin",
      avatar: "/avatar.png",
      banner: "/banner.png",
    },
  });
}
