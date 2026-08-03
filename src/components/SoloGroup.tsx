import { soloGroup } from '../data';

export function SoloGroup() {
  return (
    <section id="solo-group" className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Одному или с группой?</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Одному */}
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-indigo-500">
            <h3 className="text-xl font-bold mb-4 text-indigo-600">{soloGroup.solo.title}</h3>
            
            <div className="mb-4">
              <h4 className="font-semibold text-green-600 mb-2">Плюсы</h4>
              <ul className="space-y-1 text-sm">
                {soloGroup.solo.pros.map((pro, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-green-500 mr-2">+</span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mb-4">
              <h4 className="font-semibold text-red-600 mb-2">Минусы</h4>
              <ul className="space-y-1 text-sm">
                {soloGroup.solo.cons.map((con, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-red-500 mr-2">−</span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-blue-600 mb-2">Рекомендации</h4>
              <ul className="space-y-1 text-sm">
                {soloGroup.solo.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* С группой */}
          <div className="bg-white rounded-lg shadow-md p-6 border-t-4 border-orange-500">
            <h3 className="text-xl font-bold mb-4 text-orange-600">{soloGroup.group.title}</h3>
            {soloGroup.group.optimalSize && (
              <p className="text-sm text-gray-600 mb-4">
                Оптимальный размер: <span className="font-semibold">{soloGroup.group.optimalSize}</span>
              </p>
            )}
            
            <div className="mb-4">
              <h4 className="font-semibold text-green-600 mb-2">Плюсы</h4>
              <ul className="space-y-1 text-sm">
                {soloGroup.group.pros.map((pro, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-green-500 mr-2">+</span>
                    {pro}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mb-4">
              <h4 className="font-semibold text-red-600 mb-2">Минусы</h4>
              <ul className="space-y-1 text-sm">
                {soloGroup.group.cons.map((con, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-red-500 mr-2">−</span>
                    {con}
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold text-blue-600 mb-2">Рекомендации</h4>
              <ul className="space-y-1 text-sm">
                {soloGroup.group.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-500 mr-2">•</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
