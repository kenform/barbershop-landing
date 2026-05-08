function Barbers() {
  const barbers = [
    {
      name: "Алексей",
      experience: "Опыт 7 лет",
      specialty: "Классические стрижки, fade, оформление бороды",
      image: "https://via.placeholder.com/600x700?text=Barber+1",
      telegram: "https://t.me/your_barbershop",
    },
    {
      name: "Дмитрий",
      experience: "Опыт 5 лет",
      specialty: "Современные стрижки, текстура, индивидуальный стиль",
      image: "https://via.placeholder.com/600x700?text=Barber+2",
      telegram: "https://t.me/your_barbershop",
    },
    {
      name: "Максим",
      experience: "Опыт 6 лет",
      specialty: "Борода, опасное бритьё, премиальный уход",
      image: "https://via.placeholder.com/600x700?text=Barber+3",
      telegram: "https://t.me/your_barbershop",
    },
  ];
  return (
    <section className="bg-[#0d0d0d] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-amber-400">
            Мастера
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Люди, которым можно доверить стиль
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            У каждого мастера свой почерк, но общий стандарт один —
            аккуратная работа, внимание к деталям и уверенный результат.
          </p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {barbers.map((barber) => (
            <article
              key={barber.name}
              className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#161616] transition hover:border-amber-400/40 hover:bg-[#1b1b1b]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden bg-zinc-900">
                <img
                  src={barber.image}
                  alt={barber.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-medium">{barber.name}</h3>
                  <span className="text-sm text-amber-400">{barber.experience}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base">
                  {barber.specialty}
                </p>
                <a
                  href={barber.telegram}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center justify-center rounded-xl bg-amber-400 px-5 py-3 text-sm font-medium text-black transition hover:bg-amber-300"
                >
                  Записаться
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Barbers;