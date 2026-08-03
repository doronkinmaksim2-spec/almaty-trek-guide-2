import overview from '../data/overview.json';

export function Overview() {
  return (
    <section id="overview" className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Обзор маршрута</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="bg-white rounded-lg p-4 shadow text-center">
            <div className="text-3xl font-bold text-blue-600">{overview.totalDistanceKm} км</div>
            <div className="text-sm text-gray-600 mt-1">Расстояние</div>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow text-center">
            <div className="text-3xl font-bold text-green-600">+{overview.totalElevationGainM} м</div>
            <div className="text-sm text-gray-600 mt-1">Набор высоты</div>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow text-center">
            <div className="text-3xl font-bold text-purple-600">{overview.totalDays} дня</div>
            <div className="text-sm text-gray-600 mt-1">Дней в пути</div>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow text-center">
            <div className="text-lg font-bold text-orange-600">{overview.difficulty}</div>
            <div className="text-sm text-gray-600 mt-1">Сложность</div>
          </div>
          
          <div className="bg-white rounded-lg p-4 shadow text-center">
            <div className="text-lg font-bold text-teal-600">{overview.bestSeason}</div>
            <div className="text-sm text-gray-600 mt-1">Лучший сезон</div>
          </div>
        </div>
      </div>
    </section>
  );
}
