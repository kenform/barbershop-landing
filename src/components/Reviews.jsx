function Reviews() {
  const reviews = [
    {
      name: "Илья",
      rating: 5,
      text: "Отличная атмосфера, аккуратная стрижка и реально внимательное отношение. Хочется возвращаться.",
    },
    {
      name: "Артём",
      rating: 5,
      text: "Подобрали форму стрижки лучше, чем я ожидал. Всё чётко, спокойно и без лишней суеты.",
    },
    {
      name: "Никита",
      rating: 5,
      text: "Сильные мастера, приятный сервис и хороший уровень во всём — от встречи до результата.",
    },
  ];
  return (
    <section className="bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-amber-400">
            Отзывы
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Нас выбирают и рекомендуют
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            Несколько коротких отзывов от клиентов, которые уже доверили нам свой стиль.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <div className="text-amber-400">★★★★★</div>
            <p className="text-sm text-zinc-300 sm:text-base">
              Средний рейтинг: <span className="font-medium text-white">5.0</span>
            </p>
          </div>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {reviews.map((review, index) => (
            <article
              key={index}
              className="rounded-2xl border border-zinc-800 bg-[#181818] p-5 transition hover:border-amber-400/40 hover:bg-[#1d1d1d] sm:p-6"
            >
              <div className="text-amber-400">{"★".repeat(review.rating)}</div>
              <p className="mt-4 text-sm leading-6 text-zinc-300 sm:text-base">
                {review.text}
              </p>
              <p className="mt-5 text-sm font-medium text-white">
                — {review.name}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Reviews;