export function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-sm text-gray-400">
          Большая Алматинская Кругосветка (БАК) — путеводитель
        </p>
        <p className="text-xs text-gray-500 mt-2">
          Данные предоставлены в ознакомительных целях. Проверяйте актуальную информацию перед походом.
        </p>
        <div className="mt-4">
          <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-sm font-semibold transition-colors">
            📥 Скачать GPX
          </button>
        </div>
      </div>
    </footer>
  );
}
