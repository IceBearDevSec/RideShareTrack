import { Loader } from '@googlemaps/js-api-loader';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

if (!API_KEY) {
  console.warn('Google Maps API key not found. Using mock data instead.');
}

let googleMapsLoader: Loader | null = null;
let googleMaps: typeof google.maps | null = null;

export const initializeGoogleMaps = async (): Promise<typeof google.maps | null> => {
  if (!API_KEY) {
    return null;
  }

  if (googleMaps) {
    return googleMaps;
  }

  if (!googleMapsLoader) {
    googleMapsLoader = new Loader({
      apiKey: API_KEY,
      version: 'weekly',
      libraries: ['places', 'geometry'],
    });
  }

  try {
    googleMaps = await googleMapsLoader.load();
    return googleMaps;
  } catch (error) {
    console.error('Failed to load Google Maps:', error);
    return null;
  }
};

export interface PlacePrediction {
  place_id: string;
  description: string;
  structured_formatting: {
    main_text: string;
    secondary_text: string;
  };
}

export const getPlacePredictions = async (
  input: string
): Promise<PlacePrediction[]> => {
  if (!API_KEY || input.length < 2) {
    return [];
  }

  const maps = await initializeGoogleMaps();
  if (!maps) {
    return [];
  }

  return new Promise((resolve) => {
    const service = new maps.places.AutocompleteService();
    
    service.getPlacePredictions(
      {
        input,
        types: ['establishment', 'geocode'],
        componentRestrictions: { country: 'US' },
      },
      (predictions, status) => {
        if (status === maps.places.PlacesServiceStatus.OK && predictions) {
          resolve(predictions as PlacePrediction[]);
        } else {
          resolve([]);
        }
      }
    );
  });
};

export const getPlaceDetails = async (
  placeId: string
): Promise<{ lat: number; lng: number; address: string } | null> => {
  if (!API_KEY) {
    return null;
  }

  const maps = await initializeGoogleMaps();
  if (!maps) {
    return null;
  }

  return new Promise((resolve) => {
    const service = new maps.places.PlacesService(
      document.createElement('div')
    );

    service.getDetails(
      {
        placeId,
        fields: ['geometry.location', 'formatted_address'],
      },
      (place, status) => {
        if (status === maps.places.PlacesServiceStatus.OK && place) {
          const location = place.geometry?.location;
          if (location) {
            resolve({
              lat: location.lat(),
              lng: location.lng(),
              address: place.formatted_address || '',
            });
          } else {
            resolve(null);
          }
        } else {
          resolve(null);
        }
      }
    );
  });
};

export const calculateDistance = async (
  origin: { lat: number; lng: number },
  destination: { lat: number; lng: number }
): Promise<{ distance: number; duration: number } | null> => {
  if (!API_KEY) {
    return null;
  }

  const maps = await initializeGoogleMaps();
  if (!maps) {
    return null;
  }

  return new Promise((resolve) => {
    const service = new maps.DistanceMatrixService();

    service.getDistanceMatrix(
      {
        origins: [new maps.LatLng(origin.lat, origin.lng)],
        destinations: [new maps.LatLng(destination.lat, destination.lng)],
        travelMode: maps.TravelMode.DRIVING,
        unitSystem: maps.UnitSystem.IMPERIAL,
      },
      (response, status) => {
        if (status === maps.DistanceMatrixStatus.OK && response) {
          const result = response.rows[0]?.elements[0];
          if (result && result.status === 'OK') {
            resolve({
              distance: result.distance?.value ? result.distance.value * 0.000621371 : 0, // Convert meters to miles
              duration: result.duration?.value ? result.duration.value / 60 : 0, // Convert seconds to minutes
            });
          } else {
            resolve(null);
          }
        } else {
          resolve(null);
        }
      }
    );
  });
};