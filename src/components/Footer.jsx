function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-[#090909] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-semibold tracking-[0.2em] text-white">
              BARBER
            </p>
            <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-400">
              Премиальный барбершоп для тех, кто ценит точную работу,
              спокойную атмосферу и стиль без лишнего шума.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-amber-400">
              Навигация
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <a href="#services" className="transition hover:text-white">
                  Услуги
                </a>
              </li>
              <li>
                <a href="#barbers" className="transition hover:text-white">
                  Мастера
                </a>
              </li>
              <li>
                <a href="#reviews" className="transition hover:text-white">
                  Отзывы
                </a>
              </li>
              <li>
                <a href="#contacts" className="transition hover:text-white">
                  Контакты
                </a>
              </li>
            </ul>
          </div>
          <div id="contacts">
            <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-amber-400">
              Контакты
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-zinc-400">
              <li>
                <a
                  href="tel:+79990000000"
                  className="transition hover:text-white"
                >
                  +7 (999) 000-00-00
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/your_barbershop"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-white"
                >
                  Telegram
                </a>
              </li>
              <li>
                Ежедневно с 10:00 до 22:00
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium uppercase tracking-[0.18em] text-amber-400">
              Адрес
            </h3>
            <p className="mt-4 text-sm leading-6 text-zinc-400">
              г. Москва, ул. Примерная, 12
              <br />
              Центр города
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-zinc-800 pt-6">
          <p className="text-sm text-zinc-500">
            © 2026 BARBER. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
}
export default Footer;