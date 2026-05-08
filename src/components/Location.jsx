function Location() {
  return (
    <section id="contacts" className="bg-[#0d0d0d] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="rounded-2xl border border-zinc-800 bg-[#161616] p-6 sm:p-8">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-amber-400">
              Контакты
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Заходите в удобное время
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
              Барбершоп в центре города: легко найти, удобно добраться и просто
              записаться заранее в Telegram.
            </p>
            <div className="mt-8 space-y-5">
              <div>
                <p className="text-sm text-zinc-500">Адрес</p>
                <p className="mt-1 text-base font-medium text-white sm:text-lg">
                  г. Москва, ул. Примерная, 12
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-500">График работы</p>
                <p className="mt-1 text-base font-medium text-white sm:text-lg">
                  Ежедневно с 10:00 до 22:00
                </p>
              </div>
              <div>
                <p className="text-sm text-zinc-500">Телефон</p>
                <a
                  href="tel:+79990000000"
                  className="mt-1 inline-block text-base font-medium text-white transition hover:text-amber-400 sm:text-lg"
                >
                  +7 (999) 000-00-00
                </a>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://yandex.ru/maps"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-medium text-black transition hover:bg-amber-300"
              >
                Построить маршрут
              </a>
              <a
                href="https://t.me/your_barbershop"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-zinc-700 px-6 py-3 text-sm font-medium text-white transition hover:border-zinc-500 hover:bg-zinc-900"
              >
                Написать в Telegram
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#141416]">
            <div className="relative h-[280px] sm:h-[340px] lg:h-full">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:34px_34px]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.12),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.04),transparent_28%)]" />
              <div className="absolute left-[18%] top-[22%] h-16 w-16 rounded-full bg-white/[0.03] blur-2xl" />
              <div className="absolute right-[14%] bottom-[18%] h-20 w-20 rounded-full bg-amber-400/10 blur-3xl" />
              <div className="absolute inset-0">
                <div className="absolute left-[22%] top-[30%] h-px w-[30%] bg-zinc-700/60" />
                <div className="absolute left-[46%] top-[30%] h-[26%] w-px bg-zinc-700/60" />
                <div className="absolute left-[46%] top-[56%] h-px w-[28%] bg-zinc-700/60" />
                <div className="absolute left-[60%] top-[18%] h-[38%] w-px bg-zinc-700/50" />
              </div>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative flex flex-col items-center">
                  <div className="h-4 w-4 rounded-full bg-amber-400 shadow-[0_0_0_6px_rgba(245,158,11,0.14)]" />
                  <div className="mt-3 rounded-2xl border border-zinc-700 bg-[#171719]/90 px-4 py-3 text-center backdrop-blur-sm">
                    <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                      Локация
                    </p>
                    <p className="mt-1 text-sm font-medium text-white sm:text-base">
                      Центр города
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/45 to-transparent px-5 py-5 sm:px-6">
                <p className="text-sm uppercase tracking-[0.18em] text-zinc-500">
                  Карта
                </p>
                <p className="mt-2 text-base font-medium text-white sm:text-lg">
                  Быстро найти и удобно добраться
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default Location;