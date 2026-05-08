function Location() {
  return (
    <section className="bg-[#0d0d0d] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-stretch">
          <div className="rounded-2xl border border-zinc-800 bg-[#161616] p-6 sm:p-8">
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-amber-400">
              Контакты
            </p>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Заходите в барбершоп в удобное время
            </h2>
            <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
              Мы находимся в центре города. Легко найти, удобно добраться и ещё
              проще записаться заранее в Telegram.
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
          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#161616]">
            <div className="flex h-[320px] items-center justify-center bg-zinc-900 text-center text-zinc-500 sm:h-[380px] lg:h-full">
              <div className="px-6">
                <p className="text-sm uppercase tracking-[0.2em] text-zinc-600">
                  Карта
                </p>
                <p className="mt-3 text-base sm:text-lg">
                  Здесь будет встроенная карта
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