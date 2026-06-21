import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log("API savePositions body:", body);
    const filePath = path.join(process.cwd(), "positions.txt");
    const content = JSON.stringify(body, null, 2);
    await fs.writeFile(filePath, content, "utf8");
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Error saving positions:", err);
    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const filePath = path.join(process.cwd(), "positions.txt");
    const content = await fs.readFile(filePath, "utf8");
    const data = JSON.parse(content);
    return NextResponse.json(data);
  } catch (err) {
    console.error("Error loading positions:", err);
    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}

type ShapeType =
  | "square"
  | "circle"
  | "triangle"
  | "process"
  | "decision"
  | "start"
  | "document";

interface Item {
  id: number;
  type: ShapeType;
  x: number;
  y: number;
}

interface Page {
  id: number;
  name: string;
  items: Item[];
}

export interface PositionsData {
  pages: Page[];
}