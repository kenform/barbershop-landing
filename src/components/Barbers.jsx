function Barbers() {
  const barbers = [
    {
      name: "Алексей",
      initials: "А",
      experience: "Опыт 7 лет",
      specialty: "Классические стрижки, fade, оформление бороды",
      telegram: "#contacts",
    },
    {
      name: "Дмитрий",
      initials: "Д",
      experience: "Опыт 5 лет",
      specialty: "Современные стрижки, текстура, индивидуальный стиль",
      telegram: "#contacts",
    },
    {
      name: "Максим",
      initials: "М",
      experience: "Опыт 6 лет",
      specialty: "Борода, опасное бритьё, премиальный уход",
      telegram: "#contacts",
    },
  ];

  return (
    <section id="barbers" className="section-shell bg-[#0d0d0d] text-white">
      <div className="section-inner">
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
              className="group premium-card overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-amber-400/25 hover:bg-[#171717] hover:shadow-[0_22px_60px_rgba(0,0,0,0.34)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden border-b border-zinc-800 bg-gradient-to-br from-[#1e1e20] via-[#111214] to-[#080809]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.12),transparent_34%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),transparent_35%)]" />
                <div className="absolute -left-8 top-10 h-28 w-28 rounded-full bg-amber-400/8 blur-3xl transition duration-300 group-hover:bg-amber-400/12" />
                <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-white/[0.03] blur-3xl" />
                <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.02] to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/55 to-transparent" />

                <div className="absolute left-5 top-5 rounded-full border border-amber-400/20 bg-[#171719]/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-amber-300 sm:left-6 sm:top-6">
                  Barber profile
                </div>

                <div className="absolute right-5 top-5 rounded-2xl border border-zinc-700 bg-[#151517]/90 px-3.5 py-2.5 text-right sm:right-6 sm:top-6">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    Стаж
                  </p>
                  <p className="mt-1 text-sm font-medium text-amber-400">
                    {barber.experience}
                  </p>
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] shadow-[0_20px_44px_rgba(0,0,0,0.26)] sm:h-40 sm:w-40">
                    <div className="absolute inset-3 rounded-full border border-amber-400/10" />
                    <span className="text-6xl font-semibold tracking-[0.1em] text-white/95 sm:text-7xl">
                      {barber.initials}
                    </span>
                  </div>
                </div>

                <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      Специализация
                    </p>
                    <p className="mt-2 text-sm font-medium leading-6 text-zinc-200">
                      {barber.specialty}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-medium tracking-[0.01em] text-white">
                      {barber.name}
                    </h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.16em] text-zinc-500">
                      Премиальный мастер
                    </p>
                  </div>
                  <span className="rounded-full border border-zinc-700 bg-[#1a1a1c] px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-zinc-300">
                    Портфолио
                  </span>
                </div>

                <p className="mt-4 text-sm leading-6 text-zinc-400 sm:text-base">
                  {barber.specialty}
                </p>

                <a href={barber.telegram} className="btn-primary mt-6 px-5">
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
