import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

export async function POST(request: NextRequest) {
  const secret = request.headers.get("x-revalidate-secret");

  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json(
      { success: false, error: { message: "Invalid secret" } },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const path = body.path || "/";

    revalidatePath(path);

    return NextResponse.json({ success: true, revalidated: true, path });
  } catch {
    return NextResponse.json(
      { success: false, error: { message: "Revalidation failed" } },
      { status: 500 }
    );
  }
}
