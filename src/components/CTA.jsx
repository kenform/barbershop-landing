function CTA() {
  return (
    <section className="section-shell bg-[#111111] text-white">
      <div className="section-inner">
        <div className="relative overflow-hidden rounded-[28px] border border-zinc-800 bg-[#181818] px-6 py-10 text-center shadow-[0_24px_70px_rgba(0,0,0,0.28)] sm:px-8 sm:py-12 lg:px-12 lg:py-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.10),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.03),transparent_28%)]" />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.02] to-transparent" />
          <div className="absolute -left-8 top-10 h-24 w-24 rounded-full bg-amber-400/8 blur-3xl" />
          <div className="absolute -right-8 bottom-10 h-28 w-28 rounded-full bg-white/[0.03] blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-amber-300 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Запись
            </div>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Хороший стиль лучше
              <span className="mt-1 block text-amber-400">бронировать заранее</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
              Напиши нам в Telegram, выбери удобное время и приходи за точной
              стрижкой, аккуратной бородой и сервисом, который чувствуется с порога.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="#contacts" className="btn-primary min-w-[220px]">
                Записаться в Telegram
              </a>
              <a href="tel:+79990000000" className="btn-secondary min-w-[220px]">
                Позвонить
              </a>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-zinc-800 bg-white/[0.03] px-4 py-4">
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Формат
                </p>
                <p className="mt-2 text-sm font-medium text-white">
                  Быстрая запись без лишних шагов
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-white/[0.03] px-4 py-4">
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Сервис
                </p>
                <p className="mt-2 text-sm font-medium text-white">
                  Точная работа и спокойная подача
                </p>
              </div>
              <div className="rounded-2xl border border-zinc-800 bg-white/[0.03] px-4 py-4">
                <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Локация
                </p>
                <p className="mt-2 text-sm font-medium text-white">
                  Удобно заехать из центра города
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
