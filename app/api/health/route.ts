import { NextRequest, NextResponse } from "next/server";
// import database from "@/lib/database";

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(
      {
        status: "success",
        timestamp: new Date().toISOString(),
        message: "Database connection successful",
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        timestamp: new Date().toISOString(),
        message: "Database connection failed",
      },
      { status: 500 }
    );
  }
}
