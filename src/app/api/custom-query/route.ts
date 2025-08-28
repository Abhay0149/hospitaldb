import { NextResponse } from "next/server";
import { getDbConnection } from "@/lib/db";

export async function POST(request: Request) {
  let connection;
  try {
    const { query } = await request.json();
    if (!query || typeof query !== "string") {
      return NextResponse.json({ error: "Invalid query provided" }, { status: 400 });
    }

    connection = await getDbConnection();
    const [rows] = await connection.execute(query);
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error executing custom query:", error);
    return NextResponse.json(
      { error: "Failed to execute query", details: (error as Error).message },
      { status: 500 }
    );
  } finally {
    if (connection) await connection.end();
  }
}