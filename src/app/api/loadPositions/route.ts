import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const filePath = path.join(process.cwd(), "positions.txt");

export async function GET() {
  try {
    // tenta ler o arquivo
    const data = await fs.readFile(filePath, "utf8");

    // se estiver vazio, evita crash
    if (!data) {
      return NextResponse.json({ pages: [] });
    }

    const json = JSON.parse(data);

    return NextResponse.json(json);
  } catch (err: any) {
    // se arquivo não existir ainda
    if (err.code === "ENOENT") {
      return NextResponse.json({ pages: [] });
    }

    console.error("Error loading positions:", err);

    return NextResponse.json(
      { ok: false, error: String(err) },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return Response.json(
      { error: "Nenhum arquivo enviado" },
      { status: 400 }
    );
  }

  const texto = await file.text();
  const data = JSON.parse(texto);

  return Response.json(data);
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