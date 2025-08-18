import { Bus, BusStop } from '@/app/types';

export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the Earth in km
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return distance;
}

function deg2rad(deg: number): number {
  return deg * (Math.PI / 180);
}

export function findNearestStopIndex(busPosition: [number, number], stops: BusStop[]): number {
  let nearestIndex = 0;
  let minDistance = Infinity;

  stops.forEach((stop, index) => {
    const distance = calculateDistance(
      busPosition[0], busPosition[1],
      stop.coordinates[1], stop.coordinates[0]
    );
    if (distance < minDistance) {
      minDistance = distance;
      nearestIndex = index;
    }
  });

  return nearestIndex;
}

export function determineNextStops(busStops: BusStop[], currentIndex: number, maxStops: number = 10): number[] {
  const nextStops: number[] = [];
  
  for (let i = 1; i <= maxStops && (currentIndex + i) < busStops.length; i++) {
    const stopIndex = currentIndex + i;
    const stop = busStops[stopIndex];
    
    // Bus will stop if there are 5 or more passengers waiting
    if (stop.passengers >= 5) {
      nextStops.push(stopIndex);
    }
  }

  // If no stops have enough passengers, add the next 2 stops anyway
  if (nextStops.length === 0) {
    for (let i = 1; i <= 2 && (currentIndex + i) < busStops.length; i++) {
      nextStops.push(currentIndex + i);
    }
  }

  return nextStops;
}

export function interpolatePosition(
  start: [number, number], 
  end: [number, number], 
  progress: number
): [number, number] {
  return [
    start[0] + (end[0] - start[0]) * progress,
    start[1] + (end[1] - start[1]) * progress
  ];
}

export function formatTime(minutes: number): string {
  if (minutes < 1) {
    return `${Math.round(minutes * 60)}s`;
  }
  return `${Math.round(minutes)}m`;
}

export function getStopColor(passengers: number): string {
  if (passengers >= 15) return 'red';
  if (passengers >= 10) return 'orange';
  if (passengers >= 5) return 'yellow';
  return 'green';
}
