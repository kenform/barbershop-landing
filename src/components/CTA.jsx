function CTA() {
  return (
    <section className="bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="rounded-3xl border border-zinc-800 bg-[#1a1a1a] px-6 py-10 text-center sm:px-8 sm:py-12 lg:px-12 lg:py-16">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-amber-400">
            Запись
          </p>
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Время на хороший стиль лучше бронировать заранее
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            Напиши нам в Telegram, выбери удобное время и приходи за точной стрижкой,
            аккуратной бородой и сервисом, который чувствуется с порога.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="https://t.me/your_barbershop"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-w-[220px] items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-medium text-black transition hover:bg-amber-300"
            >
              Записаться в Telegram
            </a>
            <a
              href="tel:+79990000000"
              className="inline-flex min-w-[220px] items-center justify-center rounded-xl border border-zinc-700 px-6 py-3 text-sm font-medium text-white transition hover:border-zinc-500 hover:bg-zinc-900"
            >
              Позвонить
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export default CTA;