function Hero() {
  const facts = [
    { value: "7 лет", label: "опыта" },
    { value: "4.9", label: "рейтинг" },
    { value: "Центр", label: "города" },
  ];
  return (
    <section className="relative overflow-hidden bg-[#0b0b0c] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.04),transparent_28%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.22em] text-amber-400">
              Барбершоп премиум-класса
            </p>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              Стрижки и бритьё
              <span className="block text-amber-400">с характером</span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
              Мужские стрижки, моделирование бороды и спокойная атмосфера,
              в которую хочется возвращаться. Сильные мастера, точная работа и
              удобная запись в Telegram.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://t.me/your_barbershop"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-medium text-black transition hover:bg-amber-300"
              >
                Записаться в Telegram
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-xl border border-zinc-700 px-6 py-3 text-sm font-medium text-white transition hover:border-zinc-500 hover:bg-zinc-900"
              >
                Смотреть услуги
              </a>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-2.5 sm:mt-8 sm:gap-3">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-xl border border-zinc-800 bg-white/[0.03] px-3 py-3 text-center backdrop-blur-sm"
                >
                  <div className="text-base font-semibold text-white sm:text-lg">
                    {fact.value}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-zinc-500 sm:text-[11px]">
                    {fact.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-6 top-8 hidden h-24 w-24 rounded-full bg-amber-400/10 blur-3xl sm:block" />
            <div className="absolute -right-6 bottom-8 hidden h-28 w-28 rounded-full bg-white/5 blur-3xl sm:block" />
            <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-[#141416]/90 p-4 shadow-2xl shadow-black/30 backdrop-blur-sm sm:p-5">
              <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-[#1b1b1d] via-[#111214] to-[#09090a]">
                <div className="aspect-[4/4.8] w-full">
                  <div className="relative h-full w-full overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.10),transparent_35%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),transparent_35%)]" />
                    <div className="absolute -left-8 top-10 h-40 w-40 rounded-full bg-amber-400/10 blur-3xl" />
                    <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-white/[0.04] blur-3xl" />
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/45 to-transparent" />
                    <div className="absolute left-5 top-5 rounded-full border border-zinc-700 bg-[#171719]/90 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-zinc-300 backdrop-blur-sm sm:left-6 sm:top-6">
                      Premium grooming
                    </div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <p className="text-sm uppercase tracking-[0.18em] text-zinc-400">
                        Атмосфера
                      </p>
                      <p className="mt-2 max-w-xs text-lg font-medium text-white sm:text-xl">
                        Стиль, точность и внимание к деталям
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#171719] px-4 py-4 sm:px-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    Рейтинг
                  </p>
                  <p className="mt-2 text-base font-medium text-white sm:text-lg">
                    Клиенты возвращаются снова
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl border border-zinc-700 bg-[#1c1c1e] px-4 py-3 text-right">
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    Оценка
                  </p>
                  <p className="mt-1 text-sm font-medium text-amber-400 sm:text-base">
                    4.9 / 5
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Hero;