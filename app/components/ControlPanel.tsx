'use client';

import React from 'react';

interface ControlPanelProps {
  isRunning: boolean;
  onToggleSimulation: () => void;
  onResetSimulation: () => void;
  onSpeedChange: (speed: number) => void;
  currentSpeed: number;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  isRunning,
  onToggleSimulation,
  onResetSimulation,
  onSpeedChange,
  currentSpeed
}) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">🎮 Panel Kontrol Simulasi</h2>

      {/* Baris 1: Tombol */}
      <div className="flex flex-col sm:flex-row gap-4 items-center mb-4">
        <button
          onClick={onToggleSimulation}
          className={`px-6 py-3 rounded-lg font-semibold text-white transition-colors ${
            isRunning
              ? 'bg-red-500 hover:bg-red-600'
              : 'bg-green-500 hover:bg-green-600'
          }`}
        >
          {isRunning ? '⏸️ Pause Simulasi' : '▶️ Jalankan Simulasi'}
        </button>

        <button
          onClick={onResetSimulation}
          className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-colors"
        >
          🔄 Reset Simulasi
        </button>
      </div>

      {/* Baris 2: Kecepatan + Status */}
      <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between">
        {/* Kecepatan + Status di bawahnya */}
        <div className="flex flex-col space-y-2">
          <div className="flex items-center space-x-3">
            <label htmlFor="speed" className="text-sm font-medium text-gray-700">
              Kecepatan:
            </label>
            <select
              id="speed"
              value={currentSpeed}
              onChange={(e) => onSpeedChange(Number(e.target.value))}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
            >
              <option value={15}>Lambat (15 km/h)</option>
              <option value={25}>Normal (25 km/h)</option>
              <option value={35}>Cepat (35 km/h)</option>
              <option value={45}>Sangat Cepat (45 km/h)</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <div
              className={`w-3 h-3 rounded-full ${
                isRunning ? 'bg-green-500 animate-pulse' : 'bg-red-500'
              }`}
            ></div>
            <span className="text-sm font-medium text-gray-600">
              {isRunning ? 'Simulasi Aktif' : 'Simulasi Berhenti'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;