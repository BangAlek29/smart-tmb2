'use client';

import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Bus, BusStop } from '@/app/types';

// 🔹 Fix default Leaflet marker assets
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapComponentProps {
  bus: Bus;
  busStops: BusStop[];
  routeCoordinates?: [number, number][];
}

const MapComponent: React.FC<MapComponentProps> = ({
  bus,
  busStops,
  routeCoordinates,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);
  const busMarkerRef = useRef<L.Marker | null>(null);
  const stopMarkersRef = useRef<L.Marker[]>([]);
  const routePolylineRef = useRef<L.Polyline | null>(null);

  // 🔹 Inisialisasi map hanya sekali
  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    mapInstance.current = L.map(mapRef.current).setView(bus.currentPosition, 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(mapInstance.current);
  }, []);

  // 🔹 Update marker bus, halte, dan rute saat props berubah
  useEffect(() => {
    if (!mapInstance.current) return;

    // ======================
    // 🚍 BUS MARKER
    // ======================
    const busIcon = L.divIcon({
      html: `
        <div style="
          background: #ef4444; 
          color: white; 
          width: 30px; 
          height: 30px; 
          border-radius: 50%; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          font-size: 16px; 
          border: 2px solid white; 
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);">
          🚌
        </div>`,
      className: 'custom-div-icon',
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });

    if (busMarkerRef.current) {
      busMarkerRef.current.setLatLng(bus.currentPosition);
    } else {
      busMarkerRef.current = L.marker(bus.currentPosition, { icon: busIcon })
        .addTo(mapInstance.current)
        .bindPopup(`
          <div class="p-2">
            <h3 class="font-bold">Bus ${bus.id}</h3>
            <p>Penumpang: ${bus.passengers}/${bus.capacity}</p>
            <p>Kecepatan: ${bus.speed} km/h</p>
            <p>Status: ${bus.isMoving ? '🚦 Bergerak' : '⛔ Berhenti'}</p>
          </div>
        `);
    }

    // ======================
    // 🛑 BUS STOP MARKERS
    // ======================
    stopMarkersRef.current.forEach((marker) => marker.remove());
    stopMarkersRef.current = [];

    busStops.forEach((stop, index) => {
      const isCurrentStop = index === bus.currentStopIndex;
      const isNextStop = bus.nextStops.includes(index);

      // Warna berdasarkan jumlah penumpang
      let color = '#10b981'; // hijau default
      if (stop.passengers >= 15) color = '#ef4444';
      else if (stop.passengers >= 10) color = '#f59e0b';
      else if (stop.passengers >= 5) color = '#eab308';

      let htmlIcon = `
        <div style="
          background: ${color}; 
          color: white; 
          width: 28px; 
          height: 28px; 
          border-radius: 50%; 
          display: flex; 
          align-items: center; 
          justify-content: center; 
          font-size: 12px; 
          border: 2px solid white; 
          box-shadow: 0 2px 4px rgba(0,0,0,0.3);">
          ${stop.passengers}
        </div>`;

      // 🔹 Tambahkan efek khusus untuk halte saat ini (double circle)
      if (isCurrentStop) {
        htmlIcon = `
          <div style="
            position: relative;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            background: transparent;
            display: flex;
            align-items: center;
            justify-content: center;">
            <div style="
              position: absolute;
              width: 36px;
              height: 36px;
              border-radius: 50%;
              border: 3px solid #3b82f6;
              opacity: 0.7;"></div>
            <div style="
              background: ${color};
              color: white;
              width: 26px;
              height: 26px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 12px;
              border: 2px solid white;">
              ${stop.passengers}
            </div>
          </div>`;
      }

      // 🔹 Tambahkan efek untuk halte berikutnya (single circle highlight)
      if (isNextStop && !isCurrentStop) {
        htmlIcon = `
          <div style="
            position: relative;
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background: transparent;
            display: flex;
            align-items: center;
            justify-content: center;">
            <div style="
              position: absolute;
              width: 32px;
              height: 32px;
              border-radius: 50%;
              border: 2px dashed #8b5cf6;
              opacity: 0.7;"></div>
            <div style="
              background: ${color};
              color: white;
              width: 26px;
              height: 26px;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 12px;
              border: 2px solid white;">
              ${stop.passengers}
            </div>
          </div>`;
      }

      const stopIcon = L.divIcon({
        html: htmlIcon,
        className: 'custom-div-icon',
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const marker = L.marker([stop.coordinates[1], stop.coordinates[0]], {
        icon: stopIcon,
      })
        .addTo(mapInstance.current!)
        .bindPopup(`
          <div class="p-2 min-w-48">
            <h3 class="font-bold text-gray-800">${stop.name}</h3>
            <p class="text-sm text-gray-600">
              Penumpang menunggu: <span class="font-semibold">${stop.passengers}</span>
            </p>
            <p class="text-xs text-gray-500">
              Koordinat: ${stop.coordinates[1].toFixed(4)}, ${stop.coordinates[0].toFixed(4)}
            </p>
            ${isCurrentStop ? '<p class="text-xs text-blue-600 font-semibold mt-1">📍 Posisi Bus Saat Ini</p>' : ''}
            ${isNextStop ? '<p class="text-xs text-purple-600 font-semibold mt-1">🎯 Bus Akan Berhenti</p>' : ''}
          </div>
        `);

      stopMarkersRef.current.push(marker);
    });

    // ======================
    // 📍 ROUTE POLYLINE
    // ======================
    if (routeCoordinates?.length) {
      routePolylineRef.current?.remove();
      routePolylineRef.current = L.polyline(routeCoordinates, {
        color: '#3b82f6',
        weight: 4,
        opacity: 0.7,
        dashArray: '10, 10',
      }).addTo(mapInstance.current);
    }

    // ======================
    // 🎯 CENTER MAP
    // ======================
    mapInstance.current.setView(bus.currentPosition, mapInstance.current.getZoom());
  }, [bus, busStops, routeCoordinates]);

  return <div ref={mapRef} className="w-full h-full rounded-lg shadow-md" />;
};

export default MapComponent;
