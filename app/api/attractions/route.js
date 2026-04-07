import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

// Get /api/attractions => Get All Attractions
export async function GET(request) {
  const promisePool = mysqlPool.promise();
  const [rows, fields] = await promisePool.query("Select * from attractions");
  return NextResponse.json(rows);
}

// POST /api/attractions => Create new Attractions
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, detail, coverimage, latitude, longitude } = body;
    const promisePool = mysqlPool.promise();
    const [result] = await promisePool.query(
      "INSERT INTO attractions (name, detail, coverimage, latitude, longitude) Values (?, ?, ?, ?, ?)",
      [name, detail, coverimage, latitude, longitude],
    );
    const [rows] = await promisePool.query(
      "SELECT * FROM attractions Where id = ?",
      [result.insertId],
    );
    return NextResponse.json(rows[0], { status: 201 });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
