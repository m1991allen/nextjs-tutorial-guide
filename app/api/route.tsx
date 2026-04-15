import { NextResponse } from "next/server";

export async function GET() {
      return NextResponse.json({ message: "Hello World" });
}

export async function POST(request: NextResponse) {
      const body = await request.json();
      return NextResponse.json({ ok: true }, { status: 201  });
}
