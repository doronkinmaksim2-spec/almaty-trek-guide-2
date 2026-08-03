export interface Stage {
  id: number;
  name: string;
  distanceKm: number;
  elevationGainM: number;
  elevationLossM: number;
  durationHours: number;
  description: string;
  startPoint: string;
  endPoint: string;
}

export interface Point {
  id: string;
  name: string;
  type: 'start' | 'end' | 'pass' | 'water' | 'camp' | 'evacuation';
  lat: number;
  lon: number;
  elevationM: number;
  description?: string;
}

export interface GearItem {
  id: string;
  name: string;
  weightGrams?: number;
}

export interface GearData {
  required: {
    id: 'required';
    name: string;
    items: GearItem[];
  };
  recommended: {
    id: 'recommended';
    name: string;
    items: GearItem[];
  };
  optional: {
    id: 'optional';
    name: string;
    items: GearItem[];
  };
}

export interface GearCategory {
  id: 'required' | 'recommended' | 'optional';
  name: string;
  items: GearItem[];
}

export interface WeatherStats {
  month: string;
  avgTempC: number;
  avgHighC: number;
  avgLowC: number;
  precipitationMm: number;
}

export interface RouteOverview {
  totalDistanceKm: number;
  totalElevationGainM: number;
  totalDays: number;
  difficulty: string;
  bestSeason: string;
}
