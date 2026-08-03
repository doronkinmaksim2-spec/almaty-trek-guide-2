import { useState } from 'react';
import { gear } from '../data';
import type { GearCategory } from '../types';

export function Gear() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (itemId: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const categories: GearCategory[] = [
    gear.required,
    gear.recommended,
    gear.optional
  ];

  const totalWeight = Object.entries(checkedItems).reduce((weight, [itemId, checked]) => {
    if (!checked) return weight;
    
    for (const category of categories) {
      const item = category.items.find(i => i.id === itemId);
      if (item?.weightGrams) {
        return weight + item.weightGrams;
      }
    }
    return weight;
  }, 0);

  return (
    <section id="gear" className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">Снаряжение</h2>
        
        {totalWeight > 0 && (
          <div className="mb-6 text-center">
            <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold">
              Выбрано: {(totalWeight / 1000).toFixed(1)} кг
            </span>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div key={category.id} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold mb-4 pb-2 border-b-2 border-blue-500">
                {category.name}
              </h3>
              
              <ul className="space-y-2">
                {category.items.map((item) => (
                  <li key={item.id} className="flex items-start">
                    <input
                      type="checkbox"
                      id={item.id}
                      checked={!!checkedItems[item.id]}
                      onChange={() => toggleItem(item.id)}
                      className="mt-1 mr-3 w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                    />
                    <label htmlFor={item.id} className="text-gray-700 cursor-pointer flex-1">
                      {item.name}
                      {item.weightGrams && (
                        <span className="text-sm text-gray-500 ml-2">
                          ({item.weightGrams} г)
                        </span>
                      )}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
