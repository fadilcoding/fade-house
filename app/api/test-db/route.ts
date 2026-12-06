import { NextResponse } from "next/server";
import pool from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await pool.query("SELECT NOW()");

    return NextResponse.json({
      status: "Berhasil",
      waktu: result.rows[0].now,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { status: "Gagal terhubung ke database" },
      { status: 500 }
    );
  }
}