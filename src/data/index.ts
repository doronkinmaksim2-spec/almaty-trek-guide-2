import { Stage } from '../types';
import stagesData from './stages.json';
import overviewData from './overview.json';
import pointsData from './points.json';
import gearData from './gear.json';
import safetyData from './safety.json';
import logisticsData from './logistics.json';
import soloGroupData from './soloGroup.json';

export const stages: Stage[] = stagesData;
export const overview = overviewData;
export const points = pointsData;
export const gear = gearData as any;
export const safety = safetyData;
export const logistics = logisticsData;
export const soloGroup = soloGroupData;

export async function loadRoute() {
  const response = await fetch('/route.geojson');
  return response.json();
}
