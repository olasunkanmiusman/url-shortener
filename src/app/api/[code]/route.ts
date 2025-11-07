import { readUrls } from "@/lib/urlStore";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { code: string } }
) {
  const { code } = params;
  console.log('code', code)
  const urls = await readUrls();
  const match = urls.find((entry) => entry.urlCode === code);
console.log('match', match)
  if (match) { 
    return NextResponse.redirect(match.originalUrl.split("/")[2], 302);
  }

  return NextResponse.json(
    { ok: false, statusMessage: "URL not found", result: null },
    { status: 404 }
  );
}
