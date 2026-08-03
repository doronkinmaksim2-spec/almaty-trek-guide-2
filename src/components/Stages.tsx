import { stages } from '../data';

export function Stages() {
  return (
    <section id="stages" className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Этапы маршрута</h2>
        
        <div className="space-y-6">
          {stages.map((stage) => (
            <div key={stage.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
              <h3 className="text-xl font-bold mb-2">{stage.name}</h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <span className="text-sm text-gray-500">Расстояние</span>
                  <div className="font-semibold">{stage.distanceKm} км</div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Набор</span>
                  <div className="font-semibold text-green-600">+{stage.elevationGainM} м</div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Спуск</span>
                  <div className="font-semibold text-red-600">-{stage.elevationLossM} м</div>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Время</span>
                  <div className="font-semibold">{stage.durationHours} ч</div>
                </div>
              </div>
              
              <div className="text-sm text-gray-600 mb-3">
                <span className="font-medium">Маршрут:</span> {stage.startPoint} → {stage.endPoint}
              </div>
              
              <p className="text-gray-700">{stage.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
