import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { isAdmin } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const harga =
  data.layanan === "classic" ? 35000 :
  data.layanan === "lowfade" ? 45000 :
  data.layanan === "wash" ? 55000 :
  data.layanan === "midfade" ? 45000 :
  data.layanan === "highfade" ? 50000 :
  data.layanan === "styling" ? 65000 :
  data.layanan === "massage" ? 25000 : 0;

    if (
      !data.nama || !data.barber || !data.layanan ||
      !data.tanggal || !data.jam || harga === 0
    ) {
      return NextResponse.json(
        { message: "Data booking belum lengkap." },
        { status: 400 }
      );
    }

    const result = await pool.query(
      `INSERT INTO bookings (nama, barber, layanan, tanggal, jam, harga)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        data.nama,
        data.barber,
        data.layanan,
        data.tanggal,
        data.jam,
        harga
      ]
    );

    return NextResponse.json({
      message: "Booking berhasil disimpan!",
      booking: result.rows[0]
    });
  } catch (error) {
    console.error("Booking error:", error);

    return NextResponse.json(
      { message: "Gagal menyimpan booking." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {

    if (!(await isAdmin())) {
  return NextResponse.json(
    { message: "Akses ditolak. Silakan login sebagai admin." },
    { status: 401 }
  );
}
    const result = await pool.query(
      "SELECT * FROM bookings ORDER BY id DESC"
    );

    return NextResponse.json(result.rows);
  } catch (error) {
    console.error("Gagal mengambil booking:", error);

    return NextResponse.json(
      { message: "Gagal mengambil data booking." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {

    if (!(await isAdmin())) {
  return NextResponse.json(
    { message: "Akses ditolak. Silakan login sebagai admin." },
    { status: 401 }
  );
}
    const data = await request.json();

    const result = await pool.query(
      `UPDATE bookings
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      [data.status, data.id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { message: "Booking tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Status booking berhasil diubah.",
      booking: result.rows[0]
    });
  } catch (error) {
    console.error("Update status error:", error);

    return NextResponse.json(
      { message: "Gagal mengubah status booking." },
      { status: 500 }
    );
  }
}
export async function DELETE(request: Request) {
  try {

    if (!(await isAdmin())) {
  return NextResponse.json(
    { message: "Akses ditolak. Silakan login sebagai admin." },
    { status: 401 }
  );
}
    const data = await request.json();

    const result = await pool.query(
      "DELETE FROM bookings WHERE id = $1 RETURNING *",
      [data.id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        { message: "Booking tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Booking berhasil dihapus."
    });
  } catch (error) {
    console.error("Delete booking error:", error);

    return NextResponse.json(
      { message: "Gagal menghapus booking." },
      { status: 500 }
    );
  }
}