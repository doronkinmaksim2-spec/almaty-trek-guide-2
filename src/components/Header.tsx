export function Header() {
  const navItems = [
    { href: '#overview', label: 'Обзор' },
    { href: '#map', label: 'Карта' },
    { href: '#stages', label: 'Этапы' },
    { href: '#gear', label: 'Снаряжение' },
    { href: '#safety', label: 'Безопасность' },
    { href: '#logistics', label: 'Логистика' },
    { href: '#solo-group', label: 'Один/Группа' },
  ];

  return (
    <header className="bg-blue-600 text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">БАК — Большая Алматинская Кругосветка</h1>
          
          <nav className="hidden md:block">
            <ul className="flex space-x-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-blue-200 transition-colors text-sm"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button className="md:hidden text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
