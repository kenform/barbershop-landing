function Hero() {
  const facts = [
    { value: "7 лет", label: "опыта" },
    { value: "4.9", label: "рейтинг" },
    { value: "Центр", label: "города" },
  ];
  return (
    <section className="relative overflow-hidden bg-[#0b0b0c] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_30%)]" />
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.22em] text-amber-400">
              Барбершоп премиум-класса
            </p>
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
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
            <div className="absolute -left-6 top-10 hidden h-24 w-24 rounded-full bg-amber-400/10 blur-3xl sm:block" />
            <div className="absolute -right-6 bottom-8 hidden h-28 w-28 rounded-full bg-white/5 blur-3xl sm:block" />
            <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-[#141416]/90 shadow-2xl shadow-black/30 backdrop-blur-sm">
              <div className="grid gap-4 p-4 sm:p-5">
                <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-[#1b1b1d] via-[#111214] to-[#0c0c0d]">
                  <div className="aspect-[4/4.6] w-full">
                    <img
                      src="https://via.placeholder.com/900x1100?text=Barbershop+Atmosphere"
                      alt="Атмосфера барбершопа"
                      className="h-full w-full object-cover opacity-85"
                    />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 sm:p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-zinc-300">
                      Премиальный сервис
                    </p>
                    <p className="mt-2 text-base font-medium text-white sm:text-lg">
                      Атмосфера, в которую хочется возвращаться
                    </p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-zinc-800 bg-[#171719] px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                      Запись
                    </p>
                    <p className="mt-2 text-sm font-medium text-amber-400 sm:text-base">
                      Сегодня / Завтра
                    </p>
                  </div>
                  <div className="rounded-2xl border border-zinc-800 bg-[#171719] px-4 py-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                      Формат
                    </p>
                    <p className="mt-2 text-sm font-medium text-white sm:text-base">
                      Стрижки, борода, бритьё
                    </p>
                  </div>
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