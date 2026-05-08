function Services() {
  const services = [
    {
      title: "Мужская стрижка",
      description: "Точная форма, аккуратные линии и подбор стиля под ваш образ.",
      price: "от 1 500 ₽",
    },
    {
      title: "Стрижка + борода",
      description: "Комплексный уход: стрижка, моделирование и оформление бороды.",
      price: "от 2 300 ₽",
    },
    {
      title: "Моделирование бороды",
      description: "Чистый контур, форма и уход, который сразу меняет впечатление.",
      price: "от 1 200 ₽",
    },
    {
      title: "Бритьё опасной бритвой",
      description: "Классическое бритьё с горячим полотенцем и вниманием к деталям.",
      price: "от 1 800 ₽",
    },
  ];
  return (
    <section id="services" className="bg-[#111111] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-amber-400">
            Услуги
          </p>
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">
            Всё, что нужно для уверенного образа
          </h2>
          <p className="mt-4 text-base leading-7 text-zinc-400 sm:text-lg">
            Чёткие стрижки, уход за бородой и классический сервис в атмосфере
            премиального барбершопа.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-6">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group relative overflow-hidden rounded-[24px] border border-zinc-800 bg-[#171717] p-5 shadow-[0_18px_50px_rgba(0,0,0,0.22)] transition duration-300 hover:-translate-y-1 hover:border-amber-400/30 hover:bg-[#1b1b1b] hover:shadow-[0_0_0_1px_rgba(245,158,11,0.06),0_22px_60px_rgba(0,0,0,0.34),0_0_40px_rgba(245,158,11,0.06)] sm:p-6"
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03),transparent_35%)] opacity-70" />
              <div className="absolute -right-6 top-0 h-24 w-24 rounded-full bg-amber-400/5 blur-3xl transition duration-300 group-hover:bg-amber-400/10" />
              <div className="absolute left-0 top-0 h-20 w-full bg-gradient-to-b from-white/[0.02] to-transparent" />
              <div className="relative flex h-full flex-col">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-700 bg-[#1c1c1e] text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-400 transition duration-300 group-hover:border-amber-400/20 group-hover:text-amber-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="h-px w-8 bg-zinc-800 transition duration-300 group-hover:bg-amber-400/20" />
                  </div>
                  <span className="shrink-0 rounded-full border border-amber-400/15 bg-amber-400/10 px-3 py-1.5 text-sm font-medium text-amber-300 sm:text-[15px]">
                    {service.price}
                  </span>
                </div>
                <h3 className="text-xl font-medium leading-snug text-white sm:text-[22px]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-zinc-800 pt-4">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                    Premium service
                  </span>
                  <span className="text-sm font-medium text-zinc-300 transition duration-300 group-hover:text-white">
                    Подробнее
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Services;