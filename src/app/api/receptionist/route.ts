import { NextResponse } from "next/server";
import { getDbConnection } from "@/lib/db";

export async function GET() {
  let connection;
  try {
    connection = await getDbConnection();
    const [rows] = await connection.execute(
      "SELECT E_ID, Name, Salary, Sex FROM receptionist"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error fetching receptionist data:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  } finally {
    if (connection) await connection.end();
  }
}