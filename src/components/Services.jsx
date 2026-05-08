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
            <div
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#181818] p-5 transition duration-300 hover:border-amber-400/40 hover:bg-[#1d1d1d] hover:shadow-[0_0_0_1px_rgba(245,158,11,0.08),0_0_32px_rgba(245,158,11,0.08)] sm:p-6"
            >
              <div className="absolute right-0 top-0 h-20 w-20 rounded-full bg-amber-400/5 blur-2xl transition duration-300 group-hover:bg-amber-400/10" />
              <div className="mb-5 flex items-center justify-between gap-4">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-500">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="shrink-0 text-sm font-semibold text-amber-400 sm:text-base">
                  {service.price}
                </span>
              </div>
              <h3 className="text-lg font-medium sm:text-xl">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-zinc-400 sm:text-base">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Services;