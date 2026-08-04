import { useEffect, useRef, useState } from 'react';
import * as maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import pointsData from '../data/points.json';

interface Point {
  id: string;
  name: string;
  lat: number;
  lon: number;
  elevationM: number;
  type: 'start' | 'pass' | 'camp' | 'water' | 'end';
}

const markerColors: Record<string, string> = {
  start: '#22c55e',
  pass: '#ef4444',
  camp: '#3b82f6',
  water: '#06b6d4',
  end: '#f97316',
};

export default function InteractiveMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [terrainEnabled, setTerrainEnabled] = useState(true);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Вычисляем центр карты как среднее из всех точек
    const points = pointsData as unknown as Point[];
    const centerLat = points.reduce((sum, p) => sum + p.lat, 0) / points.length;
    const centerLon = points.reduce((sum, p) => sum + p.lon, 0) / points.length;

    // Инициализация карты
    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: {
        version: 8,
        sources: {
          'osm-tiles': {
            type: 'raster',
            tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
            tileSize: 256,
            attribution: '© OpenStreetMap contributors',
            maxzoom: 19,
          },
          'dem': {
            type: 'raster-dem',
            tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],
            tileSize: 256,
            encoding: 'terrarium',
            maxzoom: 14,
          },
        },
        layers: [
          {
            id: 'osm-layer',
            type: 'raster',
            source: 'osm-tiles',
            minzoom: 0,
            maxzoom: 19,
          },
        ],
      },
      center: [centerLon, centerLat],
      zoom: 11,
      pitch: terrainEnabled ? 45 : 0,
      bearing: 0,
    });

    map.addControl(new maplibregl.NavigationControl());

    map.on('load', async () => {
      // Добавляем рельеф
      if (terrainEnabled) {
        map.setTerrain({ source: 'dem', exaggeration: 1.5 });
      }

      // Загружаем GeoJSON с линией маршрута
      try {
        const response = await fetch(import.meta.env.BASE_URL + 'route.geojson');
        const routeGeoJSON = await response.json();

        // Добавляем источник линии
        map.addSource('route', {
          type: 'geojson',
          data: routeGeoJSON,
        });

        // Добавляем слой линии
        map.addLayer({
          id: 'route-line',
          type: 'line',
          source: 'route',
          layout: {
            'line-join': 'round',
            'line-cap': 'round',
          },
          paint: {
            'line-color': '#f97316',
            'line-width': 4,
          },
        });
      } catch (error) {
        console.warn('Не удалось загрузить route.geojson:', error);
      }

      // Добавляем маркеры для точек
      points.forEach((point) => {
        const color = markerColors[point.type] || '#6b7280';

        // Создаём HTML-элемент для маркера
        const el = document.createElement('div');
        el.style.width = '16px';
        el.style.height = '16px';
        el.style.borderRadius = '50%';
        el.style.backgroundColor = color;
        el.style.border = '2px solid white';
        el.style.boxShadow = '0 2px 4px rgba(0,0,0,0.3)';
        el.style.cursor = 'pointer';

        // Добавляем попап
        const popup = new maplibregl.Popup({ offset: 25 }).setHTML(
          `<strong>${point.name}</strong><br/>Высота: ${point.elevationM} м`
        );

        new maplibregl.Marker({ element: el })
          .setLngLat([point.lon, point.lat])
          .setPopup(popup)
          .addTo(map);
      });
    });

    mapRef.current = map;

    return () => {
      map.remove();
    };
  }, []);

  const toggleTerrain = () => {
    if (!mapRef.current) return;

    const newState = !terrainEnabled;
    setTerrainEnabled(newState);

    if (newState) {
      mapRef.current.setTerrain({ source: 'dem', exaggeration: 1.5 });
      mapRef.current.setPitch(45);
    } else {
      mapRef.current.setTerrain(null);
      mapRef.current.setPitch(0);
    }
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-6">Интерактивная карта</h2>
        
        <div className="mb-4 flex justify-center">
          <button
            onClick={toggleTerrain}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              terrainEnabled
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
            }`}
          >
            3D-рельеф: {terrainEnabled ? 'ВКЛ' : 'ВЫКЛ'}
          </button>
        </div>

        <div
          ref={mapContainerRef}
          className="w-full h-[500px] rounded-xl shadow-lg overflow-hidden"
        />

        <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white"></div>
            <span>Старт</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white"></div>
            <span>Перевал</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white"></div>
            <span>Лагерь</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-cyan-500 border-2 border-white"></div>
            <span>Вода</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-orange-500 border-2 border-white"></div>
            <span>Финиш</span>
          </div>
        </div>
      </div>
    </section>
  );
}
