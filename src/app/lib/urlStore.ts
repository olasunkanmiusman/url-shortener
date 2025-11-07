import fs from "fs/promises";
import path from "path";

const filePath = path.resolve(process.cwd(), "urls.json");

export interface UrlEntry {
  urlCode: string;
  originalUrl: string;
}

export async function readUrls(): Promise<UrlEntry[]> {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

export async function writeUrls(urls: UrlEntry[]) {
  await fs.writeFile(filePath, JSON.stringify(urls, null, 2));
}