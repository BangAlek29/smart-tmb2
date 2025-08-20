'use client';

import React from 'react';
import { Bus, BusStop } from '@/app/types';
import { formatTime } from '@/app/utils/busUtils';

interface StatsPanelProps {
  bus: Bus;
  busStops: BusStop[];
  totalStops: number;
  averagePassengers: number;
}

const StatsPanel: React.FC<StatsPanelProps> = ({ 
  bus, 
  busStops, 
  totalStops,
  averagePassengers 
}) => {
  const totalWaitingPassengers = busStops.reduce((sum, stop) => sum + stop.passengers, 0);
  const highDemandStops = busStops.filter(stop => stop.passengers >= 15).length;
  const mediumDemandStops = busStops.filter(stop => stop.passengers >= 5 && stop.passengers < 15).length;
  const lowDemandStops = busStops.filter(stop => stop.passengers < 5).length;
  const progressPercentage = Math.round(((bus.currentStopIndex + 1) / totalStops) * 100);

  const stats = [
    {
      icon: '🚏',
      label: 'Total Halte',
      value: totalStops,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: '👥',
      label: 'Total Penumpang Menunggu',
      value: totalWaitingPassengers,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: '🚨',
      label: 'Halte Demand Tinggi',
      value: highDemandStops,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      icon: '⚠️',
      label: 'Halte Demand Sedang',
      value: mediumDemandStops,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: '✅',
      label: 'Halte Demand Rendah',
      value: lowDemandStops,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: '📊',
      label: 'Rata-rata per Halte',
      value: Math.round(averagePassengers),
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">📊 Statistik Real-time</h2>
      
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Progress Rute</span>
          <span className="text-sm font-medium text-gray-700">{progressPercentage}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Halte ke-{bus.currentStopIndex + 1}</span>
          <span>dari {totalStops} halte</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className={`${stat.bgColor} rounded-lg p-4 border border-opacity-20 shadow-sm 
                       transition-transform duration-300 ease-in-out 
                       hover:scale-105 hover:shadow-lg hover:border-opacity-40 cursor-pointer`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl">{stat.icon}</span>
              <span className={`text-2xl font-bold ${stat.color}`}>
                {stat.value}
              </span>
            </div>
            <p className="text-xs text-gray-600 font-medium leading-tight">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsPanel;