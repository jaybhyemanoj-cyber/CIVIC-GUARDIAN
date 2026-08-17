import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { CivicReport } from '../types';

interface LeafletMapProps {
  reports?: CivicReport[];
  center?: [number, number];
  zoom?: number;
  interactivePin?: boolean;
  onLocationSelect?: (lat: number, lng: number, address: string) => void;
  onSelectReport?: (report: CivicReport) => void;
  height?: string;
}

const NAGPUR_CENTER: [number, number] = [21.1458, 79.0882];

export const LeafletMap: React.FC<LeafletMapProps> = ({
  reports = [],
  center = NAGPUR_CENTER,
  zoom = 13,
  interactivePin = false,
  onLocationSelect,
  onSelectReport,
  height = '400px'
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerGroupRef = useRef<L.LayerGroup | null>(null);
  const draggableMarkerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: center,
        zoom: zoom,
        scrollWheelZoom: true
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      markerGroupRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    } else {
      mapInstanceRef.current.setView(center, zoom);
    }

    const map = mapInstanceRef.current;
    const markerGroup = markerGroupRef.current;

    if (markerGroup) {
      markerGroup.clearLayers();
    }

    if (interactivePin && map) {
      // Add draggable interactive pin for location adjustment
      const pinIcon = L.divIcon({
        className: 'custom-pin critical',
        html: `📍`,
        iconSize: [36, 36],
        iconAnchor: [18, 36]
      });

      if (draggableMarkerRef.current) {
        map.removeLayer(draggableMarkerRef.current);
      }

      const marker = L.marker(center, { icon: pinIcon, draggable: true }).addTo(map);
      draggableMarkerRef.current = marker;

      marker.on('dragend', () => {
        const latLng = marker.getLatLng();
        if (onLocationSelect) {
          onLocationSelect(
            latLng.lat,
            latLng.lng,
            `Adjusted location near Medical Square, Nagpur (${latLng.lat.toFixed(4)}, ${latLng.lng.toFixed(4)})`
          );
        }
      });

      map.on('click', (e: L.LeafletMouseEvent) => {
        marker.setLatLng(e.latlng);
        if (onLocationSelect) {
          onLocationSelect(
            e.latlng.lat,
            e.latlng.lng,
            `Selected map location, Nagpur (${e.latlng.lat.toFixed(4)}, ${e.latlng.lng.toFixed(4)})`
          );
        }
      });
    } else if (reports.length > 0 && markerGroup) {
      // Add report markers
      reports.forEach(report => {
        const p = report.priority?.toLowerCase() || 'medium';
        const colorClass = p === 'critical' ? 'critical' : p === 'high' ? 'high' : p === 'medium' ? 'medium' : 'low';
        
        const pinIcon = L.divIcon({
          className: `custom-pin ${colorClass}`,
          html: `<span>${report.risk_score}</span>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });

        const marker = L.marker([report.latitude, report.longitude], { icon: pinIcon });
        
        const popupContent = `
          <div style="font-family: Inter, sans-serif; padding: 4px; max-width: 220px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
              <span style="font-size: 10px; font-weight:700; color:#10B981; text-transform:uppercase;">${report.id}</span>
              <span style="font-size: 10px; font-weight:700; background:#F3F4F6; padding:2px 6px; border-radius:4px;">${report.priority}</span>
            </div>
            <h4 style="font-weight:700; font-size:13px; margin:0 0 4px 0; color:#111827;">${report.title}</h4>
            <p style="font-size:11px; color:#4B5563; margin:0 0 6px 0;">📍 ${report.location_name}</p>
            <div style="display:flex; justify-content:space-between; font-size:11px; margin-bottom:8px;">
              <span>Dept: <b>${report.department}</b></span>
              <span>Risk: <b style="color:${report.risk_score >= 80 ? '#EF4444' : '#F59E0B'};">${report.risk_score}/100</b></span>
            </div>
          </div>
        `;

        marker.bindPopup(popupContent);
        marker.on('click', () => {
          if (onSelectReport) onSelectReport(report);
        });

        markerGroup.addLayer(marker);
      });
    }

    return () => {
      // cleanup standard
    };
  }, [reports, center, zoom, interactivePin]);

  return (
    <div 
      ref={mapContainerRef} 
      style={{ height, width: '100%' }} 
      className="rounded-3xl overflow-hidden border border-gray-200 shadow-md z-10"
    />
  );
};
