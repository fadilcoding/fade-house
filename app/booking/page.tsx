"use client";

import { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

function BookingForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [nama, setNama] = useState("");
  const [barber, setBarber] = useState("");
  const [layanan, setLayanan] = useState(
    searchParams.get("layanan") || ""
  );
  const [tanggal, setTanggal] = useState("");
  const [jam, setJam] = useState("");

  async function handleBooking(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama,
          barber,
          layanan,
          tanggal,
          jam,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Booking gagal.");
      }

      const params = new URLSearchParams({
        nama,
        barber,
        layanan,
        tanggal,
        jam,
      });

      router.push(`/konfirmasi?${params.toString()}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan."
      );
    } finally {
      setLoading(false);
    }
  }

  const hours = Array.from({ length: 15 }, (_, i) => i + 9);

  return (
    <main className="min-h-screen bg-[#111111] p-6 text-white">
      <div className="mx-auto max-w-xl rounded-3xl border border-white/10 bg-[#191919] p-8">
        <p className="font-bold tracking-widest text-amber-400">
          FADE HOUSE APPOINTMENT
        </p>

        <h1 className="mt-3 text-3xl font-black">Booking Jadwal</h1>
        <p className="mt-3 text-gray-400">
          Silakan isi data pemesanan kamu.
        </p>

        <form onSubmit={handleBooking} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block">Nama pelanggan</label>
            <input
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              required
              placeholder="Masukkan nama"
              className="w-full rounded-xl border border-white/10 bg-[#111111] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">Pilih barber</label>
            <select
              value={barber}
              onChange={(e) => setBarber(e.target.value)}
              required
              className="w-full rounded-xl border border-white/10 bg-[#111111] p-3"
            >
              <option value="">Pilih barber</option>
              <option value="Alvin">Alvin</option>
              <option value="Fadil">Fadil</option>
              <option value="Reza">Reza</option>
              <option value="Aldi">Aldi</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block">Pilih layanan</label>
            <select
              value={layanan}
              onChange={(e) => setLayanan(e.target.value)}
              required
              className="w-full rounded-xl border border-white/10 bg-[#111111] p-3"
            >
              <option value="">Pilih layanan</option>
              <option value="classic">Classic Haircut - Rp35.000</option>
              <option value="lowfade">Low Fade - Rp45.000</option>
              <option value="wash">Haircut + Wash - Rp55.000</option>
              <option value="midfade">Mid Fade - Rp45.000</option>
              <option value="highfade">High Fade - Rp50.000</option>
              <option value="styling">Haircut + Styling - Rp65.000</option>
              <option value="massage">Pijat Kepala - Rp25.000</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block">Tanggal booking</label>
            <input
              type="date"
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              min={new Date().toLocaleDateString("en-CA")}
              required
              className="w-full rounded-xl border border-white/10 bg-[#111111] p-3"
            />
          </div>

          <div>
            <label className="mb-2 block">Pilih jam booking</label>
            <select
              value={jam}
              onChange={(e) => setJam(e.target.value)}
              required
              className="w-full rounded-xl border border-white/10 bg-[#111111] p-3"
            >
              <option value="">Pilih jam</option>
              {hours.map((hour) => (
                <option
                  key={hour}
                  value={`${String(hour).padStart(2, "0")}:00`}
                >
                  {String(hour).padStart(2, "0")}:00 WIB
                </option>
              ))}
              <option value="00:00">00:00 WIB</option>
            </select>
          </div>

          {error && (
            <p className="text-sm text-red-400">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-amber-400 py-4 font-black text-black disabled:opacity-50"
          >
            {loading ? "Menyimpan..." : "Lanjutkan Booking"}
          </button>
        </form>

        <a href="/" className="mt-6 block text-center text-gray-400">
          Kembali ke Beranda
        </a>
      </div>
    </main>
  );
}

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#111111] p-6 text-center text-white">
          Memuat halaman booking...
        </main>
      }
    >
      <BookingForm />
    </Suspense>
  );
}