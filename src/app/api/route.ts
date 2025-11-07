import { ErrorResponse, SuccessAPIResponse } from "@/interface/apiResponse";
import { readUrls, writeUrls } from "@/lib/urlStore";
import { NextResponse } from "next/server";


 interface urlInterface{
     urlCode: string; originalUrl: string 
 } 
  

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    const isUrlValid =
      typeof url === "string" &&
      (url.startsWith("http://") || url.startsWith("https://"));

    if (!isUrlValid) {
      return NextResponse.json({ ok: false, error: "Invalid URL" }, { status: 400 });
    }

    const urls = await readUrls();
    const uniqueString = Date.now().toString(36) + Math.random().toString(36).substring(2);

    const existing = urls.find((entry: urlInterface) => entry.originalUrl === url);

    if (!existing) {
      urls.push({ urlCode: uniqueString, originalUrl: url });
      await writeUrls(urls);
    }

    const shortUrl = `${new URL(url).hostname}/${existing?.urlCode || uniqueString}`;

    return NextResponse.json({
      ok: true,
      statusMessage: "Short URL successfully generated",
      result: { shortUrl },
    });
  } catch {
    return NextResponse.json({
      ok: false,
      statusMessage: "Error processing request",
      result: null,
    }, { status: 500 });
  }
}


