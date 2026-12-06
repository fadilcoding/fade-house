"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Booking = {
  id: number;
  nama: string;
  barber: string;
  layanan: string;
  tanggal: string;
  jam: string;
  harga: number;
  status: string;
};

export default function AdminClient() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function getBookings() {
      try {
        const response = await fetch("/api/bookings");
        const data = await response.json();

        if (response.ok) {
          setBookings(data);
        } else if (response.status === 401) {
          router.replace("/login");
        }
      } catch (error) {
        console.error("Gagal mengambil booking:", error);
      } finally {
        setLoading(false);
      }
    }

    getBookings();
  }, [router]);

  async function handleLogout() {
    await fetch("/api/auth/logout", {
      method: "POST",
    });

    router.replace("/login");
  }

  return (
    <main className="min-h-screen bg-[#171717] p-6 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold text-amber-400">
            FADE HOUSE
          </h1>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-500"
          >
            Logout
          </button>
        </div>

        <p className="mb-8 text-gray-400">
          Dashboard Admin - Data Booking
        </p>

        <div className="mb-6 rounded-xl bg-[#252525] p-5">
          <p className="text-gray-400">Total Booking</p>
          <h2 className="mt-2 text-3xl font-bold">
            {bookings.length}
          </h2>
        </div>

        <div className="overflow-x-auto rounded-xl bg-[#252525] p-5">
          <h2 className="mb-5 text-xl font-semibold">
            Daftar Booking Pelanggan
          </h2>

          {loading ? (
            <p>Memuat data...</p>
          ) : bookings.length === 0 ? (
            <p className="text-gray-400">Belum ada booking.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-600 text-amber-400">
                <tr>
                  <th className="p-3">Nama</th>
                  <th className="p-3">Barber</th>
                  <th className="p-3">Layanan</th>
                  <th className="p-3">Tanggal</th>
                  <th className="p-3">Jam</th>
                  <th className="p-3">Harga</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>

              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-gray-700">
                    <td className="p-3">{booking.nama}</td>
                    <td className="p-3">{booking.barber}</td>
                    <td className="p-3">{booking.layanan}</td>
                    <td className="p-3">
                      {new Date(booking.tanggal).toLocaleDateString("id-ID")}
                    </td>
                    <td className="p-3">{booking.jam}</td>
                    <td className="p-3">
                      Rp{booking.harga.toLocaleString("id-ID")}
                    </td>

                    <td className="p-3">
                      <select
                        value={booking.status}
                        onChange={async (e) => {
                          const status = e.target.value;

                          const response = await fetch("/api/bookings", {
                            method: "PATCH",
                            headers: {
                              "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                              id: booking.id,
                              status,
                            }),
                          });

                          if (response.ok) {
                            setBookings((prev) =>
                              prev.map((item) =>
                                item.id === booking.id
                                  ? { ...item, status }
                                  : item
                              )
                            );
                          } else {
                            alert("Gagal mengubah status booking.");
                          }
                        }}
                        className="rounded bg-[#333] p-2 text-white"
                      >
                        <option value="Menunggu">Menunggu</option>
                        <option value="Diterima">Diterima</option>
                        <option value="Selesai">Selesai</option>
                      </select>
                    </td>

                    <td className="p-3">
                      <button
                        onClick={async () => {
                          const yakin = confirm(
                            "Yakin ingin menghapus booking ini?"
                          );

                          if (!yakin) return;

                          const response = await fetch("/api/bookings", {
                            method: "DELETE",
                            headers: {
                              "Content-Type": "application/json",
                            },
                            body: JSON.stringify({ id: booking.id }),
                          });

                          if (response.ok) {
                            setBookings((prev) =>
                              prev.filter((item) => item.id !== booking.id)
                            );
                          } else {
                            alert("Gagal menghapus booking.");
                          }
                        }}
                        className="rounded-lg bg-red-600 px-3 py-2 text-white hover:bg-red-500"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </main>
  );
}