import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    posts: [
      {
        id: "1",
        title: "Noaptea campionilor",
        likes: 128,
      },
    ],
  });
}
