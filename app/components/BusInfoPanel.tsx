'use client';

import React from 'react';
import { Bus, BusStop } from '@/app/types';

interface BusInfoPanelProps {
  bus: Bus;
  busStops: BusStop[];
}

// Helper untuk warna kapasitas bus
const getOccupancyColor = (percentage: number) => {
  if (percentage >= 90) return 'bg-red-500';
  if (percentage >= 70) return 'bg-yellow-500';
  return 'bg-green-500';
};

// Helper untuk warna jumlah penumpang di halte
const getPassengerLoadColor = (count: number) => {
  if (count >= 15) return 'bg-red-500';
  if (count >= 10) return 'bg-yellow-500';
  if (count >= 5) return 'bg-orange-500';
  return 'bg-green-500';
};

const BusInfoPanel: React.FC<BusInfoPanelProps> = ({ bus, busStops }) => {
  const currentStop = busStops[bus.currentStopIndex];
  const nextStops = bus.nextStops.map(index => busStops[index]).filter(Boolean);
  const occupancyPercentage = Math.round((bus.passengers / bus.capacity) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-4 transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]">
      {/* Header */}
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
        🚌 Bus {bus.id}
        <span
          className={`ml-2 px-2 py-1 rounded-full text-xs font-medium transition-colors ${
            bus.isMoving
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {bus.isMoving ? 'Bergerak' : 'Berhenti'}
        </span>
      </h2>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Kapasitas */}
        <div className="bg-blue-50 p-4 rounded-lg hover:bg-blue-100 transition">
          <h3 className="font-semibold text-blue-800 mb-2">👥 Kapasitas</h3>
          <p className="text-2xl font-bold text-blue-600">
            {bus.passengers}/{bus.capacity}
          </p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2 overflow-hidden">
            <div
              className={`h-2 rounded-full transition-all duration-500 ease-out ${getOccupancyColor(
                occupancyPercentage
              )} hover:opacity-90`}
              style={{ width: `${occupancyPercentage}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-1">
            {occupancyPercentage}% penuh
          </p>
        </div>

        {/* Kecepatan */}
        <div className="bg-green-50 p-4 rounded-lg hover:bg-green-100 transition">
          <h3 className="font-semibold text-green-800 mb-2">⚡ Kecepatan</h3>
          <p className="text-2xl font-bold text-green-600">{bus.speed} km/h</p>
          <p className="text-sm text-gray-600">Kecepatan saat ini</p>
        </div>

        {/* Posisi */}
        <div className="bg-purple-50 p-4 rounded-lg hover:bg-purple-100 transition">
          <h3 className="font-semibold text-purple-800 mb-2">📍 Posisi</h3>
          <p className="text-lg font-semibold text-purple-600">
            {currentStop ? currentStop.name : 'Dalam perjalanan'}
          </p>
          <p className="text-sm text-gray-600">
            {bus.currentPosition[0].toFixed(4)}, {bus.currentPosition[1].toFixed(4)}
          </p>
        </div>
      </div>

      {/* Halte Tujuan */}
      {nextStops.length > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-800 mb-3">
            🛑 Halte Tujuan Berikutnya
          </h3>
          <div className="space-y-2">
            {nextStops.slice(0, 3).map((stop, index) => (
              <div
                key={stop.id}
                className="flex items-center justify-between p-2 bg-white rounded-lg border transition transform hover:bg-gray-100 hover:scale-[1.02]"
              >
                <div className="flex items-center">
                  <span className="bg-blue-500 text-white px-2 py-1 rounded-full text-xs mr-3">
                    {index + 1}
                  </span>
                  <span className="font-medium">{stop.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">
                    👥 {stop.passengers}
                  </span>
                  <div
                    className={`w-3 h-3 rounded-full ${getPassengerLoadColor(
                      stop.passengers
                    )}`}
                  />
                </div>
              </div>
            ))}
          </div>
          {nextStops.length > 3 && (
            <p className="text-sm text-gray-600 mt-2">
              +{nextStops.length - 3} halte lainnya
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default BusInfoPanel;
