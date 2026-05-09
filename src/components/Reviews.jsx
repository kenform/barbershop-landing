function Reviews() {
  const reviews = [
    {
      name: "Илья",
      role: "Постоянный клиент",
      rating: 5,
      text: "Отличная атмосфера, аккуратная стрижка и реально внимательное отношение. Хочется возвращаться.",
    },
    {
      name: "Артём",
      role: "Новая запись",
      rating: 5,
      text: "Подобрали форму стрижки лучше, чем я ожидал. Всё чётко, спокойно и без лишней суеты.",
    },
    {
      name: "Никита",
      role: "Гость барбершопа",
      rating: 5,
      text: "Сильные мастера, приятный сервис и хороший уровень во всём — от встречи до результата.",
    },
  ];

  return (
    <section id="reviews" className="section-shell bg-[#111111] text-white">
      <div className="section-inner">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.2em] text-amber-300 sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Отзывы
          </div>

          <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl">
            Нас выбирают и рекомендуют
          </h2>

          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            Несколько коротких отзывов от клиентов, которые уже доверили нам
            свой стиль.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="rounded-full border border-zinc-800 bg-[#181818] px-3 py-1.5 text-amber-400 shadow-[0_10px_20px_rgba(0,0,0,0.14)]">
              ★★★★★
            </div>
            <p className="text-sm text-zinc-300 sm:text-base">
              Средний рейтинг: <span className="font-medium text-white">5.0</span>
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {reviews.map((review, index) => (
            <article
              key={index}
              className="group premium-card relative overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-amber-400/25 hover:bg-[#1a1a1a] hover:shadow-[0_20px_55px_rgba(0,0,0,0.3)] sm:p-6"
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.025),transparent_35%)] opacity-70" />
              <div className="absolute -right-5 top-0 h-20 w-20 rounded-full bg-amber-400/5 blur-3xl transition duration-300 group-hover:bg-amber-400/8" />

              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-medium text-white">{review.name}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                      {review.role}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-zinc-700 bg-[#1c1c1e] px-3 py-2 text-right shadow-[0_10px_18px_rgba(0,0,0,0.14)]">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                      Оценка
                    </p>
                    <p className="mt-1 text-sm font-medium text-amber-400">
                      5.0 / 5
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-y border-zinc-800 py-3">
                  <div className="text-amber-400">{"★".repeat(review.rating)}</div>
                  <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    Premium service
                  </span>
                </div>

                <p className="mt-5 flex-1 text-sm leading-7 text-zinc-300 sm:text-base">
                  {review.text}
                </p>

                <div className="mt-6 border-t border-zinc-800 pt-4">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                    Клиентский отзыв
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
