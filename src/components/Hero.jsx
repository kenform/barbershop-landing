function Hero() {
  const facts = [
    { value: "7 лет", label: "опыта" },
    { value: "4.9", label: "рейтинг" },
    { value: "Центр", label: "города" },
  ];
  return (
    <section className="relative overflow-hidden bg-[#0b0b0c] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.14),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_30%)]" />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/[0.02] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/30 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-amber-300 backdrop-blur-sm sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Барбершоп премиум-класса
            </div>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.02] sm:text-5xl lg:text-6xl">
              Стрижки и бритьё
              <span className="mt-1 block text-amber-400">с характером</span>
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
                className="inline-flex items-center justify-center rounded-xl border border-zinc-700 bg-white/[0.02] px-6 py-3 text-sm font-medium text-white transition hover:border-zinc-500 hover:bg-zinc-900"
              >
                Смотреть услуги
              </a>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-zinc-800 bg-white/[0.03] px-4 py-4 text-center shadow-[0_10px_30px_rgba(0,0,0,0.18)] backdrop-blur-sm"
                >
                  <div className="text-lg font-semibold text-white sm:text-xl">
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
            <div className="absolute -left-8 top-10 hidden h-28 w-28 rounded-full bg-amber-400/10 blur-3xl sm:block" />
            <div className="absolute -right-8 bottom-10 hidden h-32 w-32 rounded-full bg-white/[0.05] blur-3xl sm:block" />
            <div className="relative overflow-hidden rounded-[28px] border border-zinc-800 bg-[#141416]/95 p-4 shadow-[0_28px_80px_rgba(0,0,0,0.45)] backdrop-blur-sm sm:p-5">
              <div className="relative overflow-hidden rounded-[22px] border border-zinc-800 bg-gradient-to-br from-[#1b1b1d] via-[#111214] to-[#09090a]">
                <div className="aspect-[4/4.85] w-full">
                  <div className="relative h-full w-full overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(245,158,11,0.14),transparent_34%)]" />
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_32%)]" />
                    <div className="absolute -left-10 top-12 h-44 w-44 rounded-full bg-amber-400/10 blur-3xl" />
                    <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-white/[0.04] blur-3xl" />
                    <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/55 to-transparent" />
                    <div className="absolute left-5 top-5 rounded-full border border-amber-400/20 bg-[#171719]/90 px-3 py-1.5 text-xs uppercase tracking-[0.18em] text-amber-300 backdrop-blur-sm sm:left-6 sm:top-6">
                      Premium grooming
                    </div>
                    <div className="absolute right-5 top-5 rounded-2xl border border-zinc-700 bg-[#151517]/90 px-4 py-3 text-right shadow-lg backdrop-blur-sm sm:right-6 sm:top-6">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                        Рейтинг
                      </p>
                      <p className="mt-1 text-base font-medium text-amber-400">
                        4.9 / 5
                      </p>
                    </div>
                    <div className="absolute left-6 right-6 top-[32%]">
                      <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm">
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                              Атмосфера
                            </p>
                            <p className="mt-2 text-lg font-medium text-white sm:text-xl">
                              Стиль, точность и внимание к деталям
                            </p>
                          </div>
                          <div className="hidden h-12 w-px bg-zinc-800 sm:block" />
                          <div className="hidden text-right sm:block">
                            <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                              Формат
                            </p>
                            <p className="mt-2 text-sm font-medium text-zinc-200">
                              Стрижка / Борода
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl border border-zinc-800 bg-[#141416]/85 px-4 py-4 backdrop-blur-sm">
                          <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                            Сервис
                          </p>
                          <p className="mt-2 text-sm font-medium text-white">
                            Спокойная подача без суеты
                          </p>
                        </div>
                        <div className="rounded-2xl border border-zinc-800 bg-[#141416]/85 px-4 py-4 backdrop-blur-sm">
                          <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                            Подход
                          </p>
                          <p className="mt-2 text-sm font-medium text-white">
                            Чистая форма и точный результат
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="absolute bottom-24 right-10 h-24 w-24 rounded-full border border-white/10 bg-white/[0.03] blur-[2px]" />
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#171719] px-4 py-4 sm:px-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                    Почему выбирают нас
                  </p>
                  <p className="mt-2 text-base font-medium text-white sm:text-lg">
                    Премиальный сервис без лишнего шума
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