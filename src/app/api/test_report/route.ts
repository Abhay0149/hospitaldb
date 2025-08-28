import { NextResponse } from "next/server";
import { getDbConnection } from "@/lib/db";

export async function GET() {
  let connection;
  try {
    connection = await getDbConnection();
    const [rows] = await connection.execute(
      "SELECT Report_ID, P_ID, R_ID, Test_Type, Result FROM test_report"
    );
    return NextResponse.json(rows);
  } catch (error) {
    console.error("Error fetching test_report data:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  } finally {
    if (connection) await connection.end();
  }
}