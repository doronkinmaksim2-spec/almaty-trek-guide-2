import { safety } from '../data';

export function Safety() {
  return (
    <section id="safety" className="py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Безопасность</h2>
        
        {/* Экстренные контакты */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4 text-red-600">Экстренные контакты</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {safety.emergencyContacts.map((contact, idx) => (
              <div key={idx} className="bg-red-50 rounded-lg p-4 border border-red-200">
                <div className="font-semibold">{contact.name}</div>
                <a href={`tel:${contact.phone}`} className="text-lg text-red-600 font-bold">
                  {contact.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Горная болезнь */}
        <div className="mb-8 bg-yellow-50 rounded-lg p-6 border border-yellow-200">
          <h3 className="text-xl font-bold mb-4">{safety.altitudeSickness.title}</h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2 text-orange-600">Симптомы</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {safety.altitudeSickness.symptoms.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2 text-green-600">Профилактика</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {safety.altitudeSickness.prevention.map((p, idx) => (
                  <li key={idx}>{p}</li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-2 text-blue-600">Лечение</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                {safety.altitudeSickness.treatment.map((t, idx) => (
                  <li key={idx}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Точки эвакуации */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4">Точки эвакуации</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {safety.evacuationPoints.map((point, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 shadow">
                <h4 className="font-semibold">{point.name}</h4>
                <p className="text-sm text-gray-600 mt-1">{point.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Связь по участкам */}
        <div>
          <h3 className="text-xl font-bold mb-4">Связь по участкам</h3>
          <div className="space-y-3">
            {safety.communicationBySection.map((section, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 shadow flex justify-between items-center">
                <span className="font-medium">{section.section}</span>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  section.coverage.includes('нет') 
                    ? 'bg-red-100 text-red-800' 
                    : section.coverage.includes('нестабильная')
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-green-100 text-green-800'
                }`}>
                  {section.coverage}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
