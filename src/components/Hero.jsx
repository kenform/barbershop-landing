function Hero() {
  return (
    <section className="bg-[#0f0f10] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm uppercase tracking-[0.2em] text-zinc-400">
            Барбершоп премиум-класса
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Стрижки и бритьё
            <span className="block text-amber-400">с характером</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
            Мужские стрижки, моделирование бороды и атмосфера, в которую хочется
            возвращаться. Точный стиль, сильные мастера и удобная запись в Telegram.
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
        </div>
      </div>
    </section>
  );
}
export default Hero;