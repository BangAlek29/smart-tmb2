'use client';

import React from 'react';
import { BusStop } from '@/app/types';

interface BusStopListProps {
  busStops: BusStop[];
  currentStopIndex: number;
  nextStopIndices: number[];
}

const BusStopList: React.FC<BusStopListProps> = ({ 
  busStops, 
  currentStopIndex, 
  nextStopIndices 
}) => {
  const getStopStatus = (index: number) => {
    if (index === currentStopIndex) return 'current';
    if (nextStopIndices.includes(index)) return 'next';
    if (index < currentStopIndex) return 'passed';
    return 'upcoming';
  };

  const getStopColor = (passengers: number, status: string) => {
    if (status === 'current') return 'border-blue-500 bg-blue-50';
    if (status === 'next') return 'border-green-500 bg-green-50';
    if (status === 'passed') return 'border-gray-300 bg-gray-50';
    
    if (passengers >= 15) return 'border-red-400 bg-red-50';
    if (passengers >= 10) return 'border-orange-400 bg-orange-50';
    if (passengers >= 5) return 'border-yellow-400 bg-yellow-50';
    return 'border-gray-300 bg-white';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'current': return '🚌';
      case 'next': return '🎯';
      case 'passed': return '✅';
      default: return '⏳';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'current': return 'Posisi Bus';
      case 'next': return 'Akan Berhenti';
      case 'passed': return 'Sudah Dilewati';
      default: return 'Akan Dilewati';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">🚏 Daftar Halte</h2>
      
      <div className="mb-4 grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span>Posisi Bus</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          <span>Akan Berhenti</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <span>Ramai (15+)</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <span>Sedang (5-14)</span>
        </div>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {busStops.map((stop, index) => {
          const status = getStopStatus(index);
          const colorClass = getStopColor(stop.passengers, status);
          
          return (
            <div
              key={stop.id}
              className={`border-2 rounded-lg p-3 transition-all ${colorClass}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{getStatusIcon(status)}</span>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {index + 1}. {stop.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {getStatusText(status)}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">👥</span>
                    <span className="font-bold text-lg">
                      {stop.passengers}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">penumpang</p>
                </div>
              </div>
              
              {status === 'next' && (
                <div className="mt-2 p-2 bg-green-100 rounded text-sm text-green-800">
                  ⚡ Bus akan berhenti di halte ini
                </div>
              )}
              
              {status === 'current' && (
                <div className="mt-2 p-2 bg-blue-100 rounded text-sm text-blue-800">
                  📍 Bus sedang berada di area ini
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BusStopList;
