const services = [
  {
    id: "classic",
    name: "Classic Haircut",
    desc: "Potongan klasik, bersih, dan rapi.",
    price: "Rp35.000",
    number: "01",
  },
  {
    id: "lowfade",
    name: "Low Fade",
    desc: "Gaya fade modern dengan detail presisi.",
    price: "Rp45.000",
    number: "02",
  },
  {
    id: "wash",
    name: "Haircut + Wash",
    desc: "Potong rambut sekaligus keramas.",
    price: "Rp55.000",
    number: "03",
  },
  {
  id: "midfade",
  name: "Mid Fade",
  desc: "Potongan fade dengan gradasi bagian tengah.",
  price: "Rp45.000",
  number: "04",
},
{
  id: "highfade",
  name: "High Fade",
  desc: "Potongan fade tinggi dengan tampilan tegas.",
  price: "Rp50.000",
  number: "05",
},
{
  id: "styling",
  name: "Haircut + Styling",
  desc: "Potong rambut sekaligus penataan gaya.",
  price: "Rp65.000",
  number: "06",
},
{
  id: "massage",
  name: "Pijat Kepala",
  desc: "Layanan pijat kepala untuk relaksasi.",
  price: "Rp25.000",
  number: "07",
},
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#101010] text-white">
    <nav className="sticky top-0 z-50 flex flex-col gap-3 border-b border-white/10 bg-[#101010]/95 px-4 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:px-6 md:px-12">

  {/* LOGO */}
  <a href="#" className="text-xl font-black tracking-tight sm:text-2xl">
    FADE<span className="text-amber-400">HOUSE.</span>
  </a>

  {/* MENU NAVIGASI */}
  <div className="flex items-center gap-4 text-xs sm:gap-5 sm:text-sm">

    <a href="#" className="text-gray-300 transition hover:text-amber-400">
      Beranda
    </a>

    <a href="#layanan" className="text-gray-300 transition hover:text-amber-400">
      Layanan
    </a>

    <a
      href="#tentang"
      className="hidden text-gray-300 transition hover:text-amber-400 sm:block"
    >
      Tentang
    </a>

    <a
      href="#kontak"
      className="hidden text-gray-300 transition hover:text-amber-400 sm:block"
    >
      Kontak
    </a>

    <a
      href="/login"
      className="hidden text-gray-300 transition hover:text-amber-400 sm:block"
    >
      Admin
    </a>

    <a
      href="#layanan"
      className="rounded-full bg-amber-400 px-4 py-2 font-bold text-black transition hover:bg-amber-300 sm:px-5"
    >
      Booking
    </a>

  </div>
</nav>
      <section className="relative flex min-h-0 items-center overflow-hidden md:min-h-[570px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(217,161,55,0.13),transparent_50%)]" />

        <div className="relative mx-auto grid w-full max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 md:items-center md:gap-12 md:px-12 md:py-24">
          <div>
            <p className="mb-6 text-sm font-bold tracking-[0.35em] text-amber-400">
              PREMIUM BARBERSHOP
            </p>

            <h1 className="text-5xl font-black leading-[1.1] md:text-7xl">
              YOUR STYLE.
              <br />
              <span className="text-amber-400">YOUR IDENTITY.</span>
            </h1>

            <p className="mt-7 max-w-lg leading-7 text-gray-400">
              Penampilan terbaik dimulai dari potongan rambut yang tepat.
              Nikmati pengalaman grooming dengan pelayanan profesional
              di FADE HOUSE.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#layanan"
                className="rounded-full bg-amber-400 px-8 py-4 font-bold text-black transition hover:bg-amber-300"
              >
                Booking Sekarang →
              </a>

              <a
                href="#tentang"
                className="rounded-full border border-white/20 px-8 py-4 font-semibold hover:border-amber-400"
              >
                Tentang Kami
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl border border-amber-400/20" />
            <img
              src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1000"
              alt="Interior premium barbershop"
              className="relative h-[350px] w-full rounded-2xl object-cover md:h-[430px]"
            />
            <div className="absolute bottom-5 left-5 rounded-xl border border-white/10 bg-black/75 px-5 py-3 backdrop-blur">
              <p className="text-xs tracking-widest text-amber-400">
                EST. 2026
              </p>
              <p className="mt-1 font-bold">The Art of Grooming</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#181818] px-6 py-8">
        <div className="mx-auto grid max-w-6xl gap-8 text-center sm:grid-cols-3">
          <div>
            <p className="text-xl font-black text-amber-400">PROFESSIONAL</p>
            <p className="mt-2 text-sm text-gray-400">Barber berpengalaman</p>
          </div>
          <div>
            <p className="text-xl font-black text-amber-400">PRECISION</p>
            <p className="mt-2 text-sm text-gray-400">Detail potongan terbaik</p>
          </div>
          <div>
            <p className="text-xl font-black text-amber-400">COMFORT</p>
            <p className="mt-2 text-sm text-gray-400">Pelayanan nyaman</p>
          </div>
        </div>
      </section>

      <section id="layanan" className="px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="font-bold tracking-[0.3em] text-amber-400">
              OUR SERVICES
            </p>
            <h2 className="mt-4 text-4xl font-black md:text-5xl">
              PILIH GAYA KAMU
            </h2>
            <p className="mt-4 text-gray-400">
              Temukan layanan yang sesuai dengan gaya dan kebutuhanmu.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="group rounded-2xl border border-white/10 bg-[#191919] p-8 transition duration-300 hover:-translate-y-2 hover:border-amber-400/60"
              >
                <p className="text-sm font-bold tracking-widest text-amber-400">
                  SERVICE {service.number}
                </p>

                <div className="my-7 h-px bg-white/10" />

                <h3 className="text-2xl font-black">{service.name}</h3>
                <p className="mt-4 min-h-12 leading-6 text-gray-400">
                  {service.desc}
                </p>

                <p className="mt-7 text-3xl font-black text-amber-400">
                  {service.price}
                </p>

                <a
                  href={`/booking?layanan=${service.id}`}
                  className="mt-8 block rounded-xl border border-amber-400 py-3 text-center font-bold transition hover:bg-amber-400 hover:text-black"
                >
                  Booking Sekarang →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="tentang" className="bg-[#191919] px-6 py-20 md:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-bold tracking-[0.3em] text-amber-400">
            ABOUT FADE HOUSE
          </p>
          <h2 className="mt-5 text-3xl font-black md:text-5xl">
            LEBIH DARI SEKADAR POTONG RAMBUT.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-400">
            FADE HOUSE hadir untuk membantu setiap pelanggan tampil lebih
            percaya diri. Kami mengutamakan kualitas potongan, ketelitian,
            dan kenyamanan dalam setiap pelayanan.
          </p>
        </div>
      </section>

      <section id="kontak" className="bg-[#101010] px-6 py-20 md:px-12">
  <div className="mx-auto max-w-4xl text-center">
    <p className="font-bold tracking-[0.3em] text-amber-400">
      CONTACT US
    </p>

    <h2 className="mt-5 text-4xl font-black">
      HUBUNGI KAMI
    </h2>

    <div className="mt-10 grid gap-6 sm:grid-cols-3">
      <div className="rounded-2xl border border-white/10 bg-[#191919] p-6">
        <h3 className="font-bold text-amber-400">WHATSAPP</h3>
        <a
          href="https://wa.me/628111111111"
          className="mt-3 block text-gray-300 hover:text-amber-400"
        >
          081111111111
        </a>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#191919] p-6">
        <h3 className="font-bold text-amber-400">EMAIL</h3>
        <a
          href="mailto:fadehouse@gmail.com"
          className="mt-3 block text-gray-300 hover:text-amber-400"
        >
          fadehouse@gmail.com
        </a>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#191919] p-6">
        <h3 className="font-bold text-amber-400">ALAMAT</h3>
        <p className="mt-3 text-gray-300">
          Banda Aceh, Indonesia
        </p>
      </div>
    </div>
  </div>
</section>

      <footer className="border-t border-white/10 px-6 py-10 text-center">
        <h2 className="text-2xl font-black">
          FADE<span className="text-amber-400">HOUSE.</span>
        </h2>
        <p className="mt-3 text-sm text-gray-500">
          Your Style. Your Identity.
        </p>
        <div className="mt-6 flex justify-center gap-6 text-sm">
  <a
    href="https://wa.me/081260407622"
    target="_blank"
    rel="noreferrer"
    className="text-gray-400 hover:text-amber-400"
  >
    WhatsApp
  </a>

  <a
    href="https://instagram.com/fadehouse.bandaaceh"
    target="_blank"
    rel="noreferrer"
    className="text-gray-400 hover:text-amber-400"
  >
    Instagram
  </a>

  <a
    href="mailto:fadehouse@gmail.com"
    className="text-gray-400 hover:text-amber-400"
  >
    Email
  </a>
</div>
        <p className="mt-6 text-xs text-gray-600">
          © 2026 FADE HOUSE. All Rights Reserved.
        </p>
      </footer>
    </main>
  );
}