function Hero() {
  const facts = [
    { value: "7 лет", label: "опыта" },
    { value: "4.9", label: "рейтинг" },
    { value: "Центр", label: "города" },
  ];
  return (
    <section className="overflow-hidden bg-[#0b0b0c] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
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
            <div className="mt-8 grid grid-cols-3 gap-3 sm:mt-10 sm:gap-4">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-zinc-800 bg-[#141416] px-4 py-4 text-center"
                >
                  <div className="text-lg font-semibold text-white sm:text-xl">
                    {fact.value}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-zinc-500">
                    {fact.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-6 top-8 hidden h-24 w-24 rounded-full bg-amber-400/10 blur-2xl sm:block" />
            <div className="absolute -right-8 bottom-8 hidden h-28 w-28 rounded-full bg-white/5 blur-2xl sm:block" />
            <div className="overflow-hidden rounded-3xl border border-zinc-800 bg-[#141416] shadow-2xl shadow-black/30">
              <div className="aspect-[4/5] w-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900">
                <img
                  src="https://via.placeholder.com/900x1100?text=Barbershop+Photo"
                  alt="Интерьер барбершопа"
                  className="h-full w-full object-cover opacity-90"
                />
              </div>
              <div className="border-t border-zinc-800 px-5 py-5 sm:px-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">
                      Премиальный сервис
                    </p>
                    <p className="mt-2 text-base font-medium text-white sm:text-lg">
                      Стиль, точность и внимание к деталям
                    </p>
                  </div>
                  <div className="shrink-0 rounded-2xl border border-zinc-700 bg-[#1a1a1c] px-4 py-3 text-right">
                    <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                      Запись
                    </p>
                    <p className="mt-1 text-sm font-medium text-amber-400">
                      Сегодня / Завтра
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