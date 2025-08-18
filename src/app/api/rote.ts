import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";

// شبیه سازی دیتابیس با آرایه (بعدا میتونی با Prisma یا Mongo وصل کنی)
let categories: { id: string; name: string; subcategories: any[] }[] = [];

export async function GET() {
  return NextResponse.json(categories);
}

export async function POST(req: NextRequest) {
  const { name } = await req.json();
  const newCat = { id: uuidv4(), name, subcategories: [] };
  categories.push(newCat);
  return NextResponse.json(newCat);
}
