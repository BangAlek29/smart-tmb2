export interface BusStop {
  id: number;
  name: string;
  coordinates: [number, number]; // [longitude, latitude]
  passengers: number;
  isActive: boolean;
}

export interface Bus {
  id: string;
  currentPosition: [number, number]; // [latitude, longitude]
  passengers: number;
  capacity: number;
  speed: number; // km/h
  currentStopIndex: number;
  isMoving: boolean;
  nextStops: number[]; // indices of stops where bus will stop
}

export interface RouteData {
  distance: number; // in km
  duration: number; // in minutes
  geometry: {
    coordinates: [number, number][];
  };
}
