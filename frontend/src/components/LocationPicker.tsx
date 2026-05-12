import React, { useState } from 'react';
import { MapPin } from 'lucide-react';

interface LocationPickerProps {
  onLocationSelect: (location: { lat: number; lng: number } | null) => void;
}

export const LocationPicker: React.FC<LocationPickerProps> = ({ onLocationSelect }) => {
  const [locationStr, setLocationStr] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleGetLocation = () => {
    setLoading(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setLocationStr(`${lat.toFixed(6)}, ${lng.toFixed(6)}`);
          onLocationSelect({ lat, lng });
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          alert('No se pudo obtener la ubicación. Comprueba los permisos.');
          setLoading(false);
        }
      );
    } else {
      alert('Geolocalización no soportada en este navegador.');
      setLoading(false);
    }
  };

  return (
    <div style={{ margin: '10px 0', display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <label style={{ fontSize: '14px', fontWeight: 'bold' }}>Ubicación In Situ</label>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button 
          onClick={handleGetLocation} 
          disabled={loading}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px', background: '#e2e8f0', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer', flex: 1, justifyContent: 'center' }}
        >
          <MapPin size={20} />
          {loading ? 'Obteniendo...' : 'Capturar Ubicación (GPS)'}
        </button>
      </div>
      {locationStr && <span style={{ fontSize: '14px', color: '#16a34a' }}>✓ Ubicación capturada: {locationStr}</span>}
    </div>
  );
};
