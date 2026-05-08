function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0b0b0c]/80 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="text-lg font-semibold tracking-[0.22em] text-white transition hover:text-amber-400"
        >
          BARBER
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#services"
            className="text-sm text-zinc-300 transition hover:text-white"
          >
            Услуги
          </a>
          <a
            href="#barbers"
            className="text-sm text-zinc-300 transition hover:text-white"
          >
            Мастера
          </a>
          <a
            href="#reviews"
            className="text-sm text-zinc-300 transition hover:text-white"
          >
            Отзывы
          </a>
          <a
            href="#contacts"
            className="text-sm text-zinc-300 transition hover:text-white"
          >
            Контакты
          </a>
        </nav>
        <a
          href="https://t.me/your_barbershop"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-medium text-black transition hover:bg-amber-300 sm:px-5"
        >
          Записаться
        </a>
      </div>
    </header>
  );
}
export default Header;