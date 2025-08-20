'use client';

import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Bus, BusStop } from '@/app/types';
import { BUS_STOPS, INITIAL_BUS_POSITION } from '@/app/data/busStops';
import { 
  findNearestStopIndex, 
  determineNextStops, 
  interpolatePosition,
  calculateDistance 
} from '@/app/utils/busUtils';
import { generateRandomPassengerCounts, getRandomBusPassengers } from '@/app/utils/clientUtils';
import BusInfoPanel from '@/app/components/BusInfoPanel';
import BusStopList from '@/app/components/BusStopList';
import ControlPanel from '@/app/components/ControlPanel';
import StatsPanel from '@/app/components/StatsPanel';
import NotificationSystem, { Notification } from '@/app/components/NotificationSystem';

// Dynamic import to avoid SSR issues with Leaflet
const MapComponent = dynamic(() => import('@/app/components/MapComponent'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-96 bg-gray-200 animate-pulse rounded-lg flex items-center justify-center">
      Loading Map...
    </div>
  )
});

const BusSimulation: React.FC = () => {
  const [busStops, setBusStops] = useState<BusStop[]>(BUS_STOPS);
  const [bus, setBus] = useState<Bus>({
    id: 'TMB001',
    currentPosition: INITIAL_BUS_POSITION,
    passengers: 15,
    capacity: 30,
    speed: 25,
    currentStopIndex: 0,
    isMoving: true,
    nextStops: []
  });
  const [isSimulationRunning, setIsSimulationRunning] = useState(true);
  const [routeCoordinates, setRouteCoordinates] = useState<[number, number][]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  // Hydration fix
  useEffect(() => setIsHydrated(true), []);

  // Init bus & next stops
  useEffect(() => {
    const nearestStopIndex = findNearestStopIndex(bus.currentPosition, busStops);
    const nextStops = determineNextStops(busStops, nearestStopIndex);
    
    setBus(prev => ({
      ...prev,
      currentStopIndex: nearestStopIndex,
      nextStops
    }));

    const route: [number, number][] = [bus.currentPosition];
    nextStops.slice(0, 3).forEach(stopIndex => {
      const stop = busStops[stopIndex];
      route.push([stop.coordinates[1], stop.coordinates[0]]);
    });
    setRouteCoordinates(route);
  }, []);

  // Simulation
  useEffect(() => {
    if (!isSimulationRunning || !isHydrated) return;

    const simulationInterval = setInterval(() => {
      setBus(prevBus => {
        const nextBus = { ...prevBus };
        const currentStop = busStops[nextBus.currentStopIndex];

        // Picking up passengers
        if (currentStop && nextBus.nextStops.includes(nextBus.currentStopIndex)) {
          const passengersToPickUp = Math.min(
            currentStop.passengers, 
            nextBus.capacity - nextBus.passengers
          );
          
          nextBus.passengers += passengersToPickUp;

          if (passengersToPickUp > 0) {
            addNotification(
              `Bus mengambil ${passengersToPickUp} penumpang di ${currentStop.name}`,
              'success'
            );
          }
          
          setBusStops(prevStops => 
            prevStops.map((stop, index) => 
              index === nextBus.currentStopIndex 
                ? { ...stop, passengers: stop.passengers - passengersToPickUp }
                : stop
            )
          );
          
          nextBus.isMoving = false;
          nextBus.nextStops = nextBus.nextStops.filter(
            stopIndex => stopIndex !== nextBus.currentStopIndex
          );
          
          setTimeout(() => {
            setBus(bus => ({ ...bus, isMoving: true }));
          }, 2000);
          
          return nextBus;
        }

        // Move bus
        if (nextBus.isMoving && nextBus.currentStopIndex < busStops.length - 1) {
          const targetStopIndex = nextBus.currentStopIndex + 1;
          const targetStop = busStops[targetStopIndex];
          const targetPosition: [number, number] = [targetStop.coordinates[1], targetStop.coordinates[0]];
          
          const distance = calculateDistance(
            nextBus.currentPosition[0], nextBus.currentPosition[1],
            targetPosition[0], targetPosition[1]
          );
          
          if (distance < 0.1) {
            nextBus.currentStopIndex = targetStopIndex;
            nextBus.currentPosition = targetPosition;
            addNotification(`Bus tiba di ${targetStop.name}`, 'info');
            
            const newNextStops = determineNextStops(busStops, nextBus.currentStopIndex);
            nextBus.nextStops = newNextStops;
            
            const newRoute: [number, number][] = [nextBus.currentPosition];
            newNextStops.slice(0, 3).forEach(stopIndex => {
              const stop = busStops[stopIndex];
              newRoute.push([stop.coordinates[1], stop.coordinates[0]]);
            });
            setRouteCoordinates(newRoute);
            
            const passengersGettingOff = Math.max(0, nextBus.passengers - Math.floor(Math.random() * 5));
            nextBus.passengers = passengersGettingOff;
          } else {
            const moveSpeed = 0.0001;
            nextBus.currentPosition = interpolatePosition(
              nextBus.currentPosition,
              targetPosition,
              moveSpeed / distance
            );
          }
        }

        return nextBus;
      });

      // Update halte
      setBusStops(prevStops => 
        prevStops.map(stop => ({
          ...stop,
          passengers: Math.max(0, stop.passengers + (Math.random() > 0.7 ? Math.floor(Math.random() * 3) - 1 : 0))
        }))
      );

    }, 1000);

    return () => clearInterval(simulationInterval);
  }, [isSimulationRunning, busStops, isHydrated]);

  // Controls
  const toggleSimulation = () => setIsSimulationRunning(!isSimulationRunning);
  const resetSimulation = () => {
    const newPassengerCounts = generateRandomPassengerCounts(BUS_STOPS.length);
    setBusStops(BUS_STOPS.map((stop, index) => ({ 
      ...stop, 
      passengers: newPassengerCounts[index] 
    })));
    setBus({
      id: 'TMB001',
      currentPosition: INITIAL_BUS_POSITION,
      passengers: getRandomBusPassengers(),
      capacity: 30,
      speed: 25,
      currentStopIndex: 0,
      isMoving: true,
      nextStops: []
    });
    setIsSimulationRunning(true);
  };
  const handleSpeedChange = (newSpeed: number) => {
    setBus(prev => ({ ...prev, speed: newSpeed }));
  };

  const averagePassengers = busStops.reduce((sum, stop) => sum + stop.passengers, 0) / busStops.length;

  if (!isHydrated) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mb-4"></div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">🚌 Memuat Smart TMB</h2>
            <p className="text-gray-600">Menyiapkan simulasi TransMetro Bandung...</p>
          </div>
        </div>
      </div>
    );
  }

  // Notifications
  const addNotification = (message: string, type: Notification['type'] = 'info') => {
    const newNotification: Notification = {
      id: Date.now().toString(),
      message,
      type,
      timestamp: new Date()
    };
    setNotifications(prev => [...prev, newNotification]);
  };
  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <NotificationSystem 
        notifications={notifications}
        onRemoveNotification={removeNotification}
      />
      
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          🚌 Smart TMB - TransMetro Bandung
        </h1>
        <p className="text-gray-600 mb-4">
          Sistem monitoring dan simulasi bus TransMetro Bandung secara real-time dengan teknologi AI
        </p>
      </div>

      {/* Control Panel with hover */}
      <div className="transition duration-300 hover:shadow-2xl hover:scale-[1.01] rounded-2xl">
        <ControlPanel 
          isRunning={isSimulationRunning}
          onToggleSimulation={toggleSimulation}
          onResetSimulation={resetSimulation}
          onSpeedChange={handleSpeedChange}
          currentSpeed={bus.speed}
        />
      </div>

      {/* Stats Panel with hover */}
      <div className="mt-4 transition duration-300 hover:shadow-2xl hover:scale-[1.01] rounded-2xl">
        <StatsPanel 
          bus={bus}
          busStops={busStops}
          totalStops={busStops.length}
          averagePassengers={averagePassengers}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-6">
        <div className="xl:col-span-2 space-y-6">
          <BusInfoPanel bus={bus} busStops={busStops} />
          
          {/* Map with hover */}
          <div className="bg-white rounded-2xl shadow-lg p-6 transition duration-300 hover:shadow-2xl hover:scale-[1.01]">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">🗺️ Peta Rute Real-time</h2>
            <div className="h-96 w-full">
              <MapComponent 
                bus={bus} 
                busStops={busStops} 
                routeCoordinates={routeCoordinates}
              />
            </div>
          </div>
        </div>

        {/* Bus Stop List with hover */}
        <div className="xl:col-span-1 transition duration-300 hover:shadow-2xl hover:scale-[1.01] rounded-2xl">
          <BusStopList 
            busStops={busStops} 
            currentStopIndex={bus.currentStopIndex}
            nextStopIndices={bus.nextStops}
          />
        </div>
      </div>
    </div>
  );
};

export default BusSimulation;
