import { NextResponse } from "next/server";

const notifications = [
  {
    id: "n1",
    title: "Ai un comentariu nou",
    type: "comment",
  },
  {
    id: "n2",
    title: "Owner-ul a dat heart postării tale",
    type: "heart",
  },
];

export async function GET() {
  return NextResponse.json({ items: notifications });
}
