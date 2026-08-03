import { logistics } from '../data';

export function Logistics() {
  return (
    <section id="logistics" className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Логистика и нацпарк</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Старт */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-3 text-green-600">{logistics.start.title}</h3>
            <p className="text-gray-700 mb-4">{logistics.start.description}</p>
            <ul className="space-y-2 text-sm">
              {logistics.start.howToGetThere.map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-green-500 mr-2">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Финиш */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold mb-3 text-blue-600">{logistics.finish.title}</h3>
            <p className="text-gray-700 mb-4">{logistics.finish.description}</p>
            <ul className="space-y-2 text-sm">
              {logistics.finish.howToLeave.map((item, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-blue-500 mr-2">→</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Нацпарк */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold mb-4 text-purple-600">{logistics.nationalPark.title}</h3>
          
          <div className="mb-6">
            <h4 className="font-semibold mb-2">Пропуск в парк</h4>
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="mb-2">
                <span className="font-medium">Название:</span> {logistics.nationalPark.permitInfo.name}
              </p>
              <p className="mb-2">
                <span className="font-medium">Стоимость:</span> {logistics.nationalPark.permitInfo.price}
              </p>
              <p className="font-medium">Где получить:</p>
              <ul className="list-disc list-inside text-sm mt-1">
                {logistics.nationalPark.permitInfo.whereToGet.map((place, idx) => (
                  <li key={idx}>{place}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Правила парка</h4>
            <ul className="space-y-2">
              {logistics.nationalPark.rules.map((rule, idx) => (
                <li key={idx} className="flex items-start">
                  <span className="text-purple-500 mr-2 mt-1">✓</span>
                  <span className="text-gray-700">{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
