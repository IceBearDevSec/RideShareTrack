import React, { useEffect, useRef, useState } from 'react';
import { initializeGoogleMaps } from '../services/googleMapsService';
import { Location } from '../types';

interface MapViewProps {
  from?: Location;
  to?: Location;
  className?: string;
}

const MapView: React.FC<MapViewProps> = ({ from, to, className = '' }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const directionsRendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initMap = async () => {
      try {
        const maps = await initializeGoogleMaps();
        if (!maps || !mapRef.current) {
          setError('Google Maps failed to load');
          return;
        }

        const defaultCenter = { lat: 39.8283, lng: -98.5795 }; // Center of US
        
        const map = new maps.Map(mapRef.current, {
          zoom: 4,
          center: defaultCenter,
          styles: [
            {
              featureType: 'poi',
              elementType: 'labels',
              stylers: [{ visibility: 'off' }],
            },
          ],
        });

        const directionsRenderer = new maps.DirectionsRenderer({
          suppressMarkers: false,
          polylineOptions: {
            strokeColor: '#3498db',
            strokeOpacity: 0.8,
            strokeWeight: 4,
          },
        });

        directionsRenderer.setMap(map);
        
        mapInstanceRef.current = map;
        directionsRendererRef.current = directionsRenderer;
        setIsLoaded(true);
      } catch (err) {
        console.error('Error initializing map:', err);
        setError('Failed to initialize map');
      }
    };

    initMap();
  }, []);

  useEffect(() => {
    if (!isLoaded || !mapInstanceRef.current || !directionsRendererRef.current) {
      return;
    }

    const showRoute = async () => {
      if (!from || !to || !from.latitude || !from.longitude || !to.latitude || !to.longitude) {
        return;
      }

      try {
        const maps = await initializeGoogleMaps();
        if (!maps) return;

        const directionsService = new maps.DirectionsService();
        
        const request: google.maps.DirectionsRequest = {
          origin: new maps.LatLng(from.latitude, from.longitude),
          destination: new maps.LatLng(to.latitude, to.longitude),
          travelMode: maps.TravelMode.DRIVING,
        };

        directionsService.route(request, (result, status) => {
          if (status === 'OK' && result) {
            directionsRendererRef.current?.setDirections(result);
          } else {
            console.error('Directions request failed:', status);
            
            // Fallback: just show markers
            const map = mapInstanceRef.current;
            if (map) {
              new maps.Marker({
                position: { lat: from.latitude!, lng: from.longitude! },
                map,
                title: 'Pickup Location',
                icon: {
                  path: maps.SymbolPath.CIRCLE,
                  scale: 8,
                  fillColor: '#4CAF50',
                  fillOpacity: 1,
                  strokeWeight: 2,
                  strokeColor: '#ffffff',
                },
              });

              new maps.Marker({
                position: { lat: to.latitude!, lng: to.longitude! },
                map,
                title: 'Destination',
                icon: {
                  path: maps.SymbolPath.CIRCLE,
                  scale: 8,
                  fillColor: '#f44336',
                  fillOpacity: 1,
                  strokeWeight: 2,
                  strokeColor: '#ffffff',
                },
              });

              // Fit bounds to show both markers
              const bounds = new maps.LatLngBounds();
              bounds.extend({ lat: from.latitude!, lng: from.longitude! });
              bounds.extend({ lat: to.latitude!, lng: to.longitude! });
              map.fitBounds(bounds);
            }
          }
        });
      } catch (err) {
        console.error('Error showing route:', err);
      }
    };

    showRoute();
  }, [from, to, isLoaded]);

  if (error) {
    return (
      <div className={`map-error ${className}`}>
        <div className="map-error-content">
          <h3>Map Unavailable</h3>
          <p>{error}</p>
          <p>Please check your Google Maps API configuration.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`map-container ${className}`}>
      <div ref={mapRef} className="map" />
      {!isLoaded && (
        <div className="map-loading">
          <div>Loading map...</div>
        </div>
      )}
    </div>
  );
};

export default MapView;