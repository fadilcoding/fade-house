import { Suspense } from "react";

const services: Record<string, { name: string; price: string }> = {
  classic: { name: "Classic Haircut", price: "Rp35.000" },
  lowfade: { name: "Low Fade", price: "Rp45.000" },
  wash: { name: "Haircut + Wash", price: "Rp55.000" },
};

type SearchParams = Promise<{
  nama?: string;
  barber?: string;
  layanan?: string;
  tanggal?: string;
  jam?: string;
}>;

async function KonfirmasiContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const data = await searchParams;
  const service = services[data.layanan || ""];

  return (
    <main className="min-h-screen bg-[#111111] p-6 text-white">
      <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-white/10 bg-[#191919] p-8">
        <div className="text-center">
          <p className="font-bold tracking-widest text-amber-400">
            FADE HOUSE
          </p>
          <h1 className="mt-4 text-3xl font-black">
            Konfirmasi Booking
          </h1>
          <p className="mt-3 text-gray-400">
            Periksa kembali pesanan kamu.
          </p>
        </div>

        <div className="mt-8 space-y-5 rounded-2xl bg-[#111111] p-6">
          <div>
            <p className="text-sm text-gray-400">Nama pelanggan</p>
            <p className="font-bold">{data.nama || "-"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Barber</p>
            <p className="font-bold">{data.barber || "-"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Layanan</p>
            <p className="font-bold">{service?.name || "-"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Harga</p>
            <p className="font-bold text-amber-400">
              {service?.price || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Tanggal booking</p>
            <p className="font-bold">{data.tanggal || "-"}</p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Jam booking</p>
            <p className="font-bold">{data.jam || "-"}</p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-amber-400/30 p-4 text-center">
          <p className="font-bold text-amber-400">
            Data Booking Berhasil Diterima!
          </p>
          <p className="mt-2 text-sm text-gray-400">
            Silakan periksa detail pesanan kamu.
          </p>
        </div>

        <a
          href="/"
          className="mt-7 block rounded-xl bg-amber-400 py-4 text-center font-black text-black"
        >
          Kembali ke Beranda
        </a>
      </div>
    </main>
  );
}

export default function KonfirmasiPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#111111] p-6 text-center text-white">
          Memuat konfirmasi booking...
        </main>
      }
    >
      <KonfirmasiContent searchParams={searchParams} />
    </Suspense>
  );
}