import { Location } from '../types';
import { getPlacePredictions, getPlaceDetails } from './googleMapsService';

export interface LocationSuggestion extends Location {
  id: string;
  displayName: string;
  description: string;
}

const mockLocations: LocationSuggestion[] = [
  // New York
  { id: '1', address: '1600 Broadway, New York, NY', displayName: 'Times Square', description: 'Midtown Manhattan, NY', latitude: 40.7580, longitude: -73.9855 },
  { id: '2', address: '350 5th Ave, New York, NY', displayName: 'Empire State Building', description: 'Midtown Manhattan, NY', latitude: 40.7484, longitude: -73.9857 },
  { id: '3', address: '1 World Trade Center, New York, NY', displayName: 'One World Trade Center', description: 'Financial District, NY', latitude: 40.7127, longitude: -74.0134 },
  { id: '4', address: 'Central Park, New York, NY', displayName: 'Central Park', description: 'Manhattan, NY', latitude: 40.7829, longitude: -73.9654 },
  { id: '5', address: 'Brooklyn Bridge, New York, NY', displayName: 'Brooklyn Bridge', description: 'Brooklyn/Manhattan, NY', latitude: 40.7061, longitude: -73.9969 },
  
  // San Francisco
  { id: '6', address: '1 Hacker Way, Menlo Park, CA', displayName: 'Meta Headquarters', description: 'Menlo Park, CA', latitude: 37.4845, longitude: -122.1478 },
  { id: '7', address: 'Golden Gate Bridge, San Francisco, CA', displayName: 'Golden Gate Bridge', description: 'San Francisco, CA', latitude: 37.8199, longitude: -122.4783 },
  { id: '8', address: 'Pier 39, San Francisco, CA', displayName: 'Pier 39', description: 'Fisherman\'s Wharf, San Francisco, CA', latitude: 37.8086, longitude: -122.4098 },
  { id: '9', address: '1 Infinite Loop, Cupertino, CA', displayName: 'Apple Park', description: 'Cupertino, CA', latitude: 37.3318, longitude: -122.0312 },
  
  // Los Angeles
  { id: '10', address: '1750 N Vine St, Hollywood, CA', displayName: 'Hollywood Sign', description: 'Hollywood, Los Angeles, CA', latitude: 34.1341, longitude: -118.3215 },
  { id: '11', address: 'Santa Monica Pier, Santa Monica, CA', displayName: 'Santa Monica Pier', description: 'Santa Monica, CA', latitude: 34.0094, longitude: -118.4973 },
  { id: '12', address: 'LAX Airport, Los Angeles, CA', displayName: 'Los Angeles International Airport', description: 'LAX, Los Angeles, CA', latitude: 33.9425, longitude: -118.4081 },
  
  // Chicago
  { id: '13', address: 'Millennium Park, Chicago, IL', displayName: 'Millennium Park', description: 'Downtown Chicago, IL', latitude: 41.8826, longitude: -87.6226 },
  { id: '14', address: 'Navy Pier, Chicago, IL', displayName: 'Navy Pier', description: 'Chicago, IL', latitude: 41.8917, longitude: -87.6086 },
  { id: '15', address: 'O\'Hare Airport, Chicago, IL', displayName: 'O\'Hare International Airport', description: 'Chicago, IL', latitude: 41.9742, longitude: -87.9073 },
  
  // Miami
  { id: '16', address: 'South Beach, Miami Beach, FL', displayName: 'South Beach', description: 'Miami Beach, FL', latitude: 25.7907, longitude: -80.1300 },
  { id: '17', address: 'Miami International Airport, Miami, FL', displayName: 'Miami International Airport', description: 'Miami, FL', latitude: 25.7959, longitude: -80.2870 },
  
  // Seattle
  { id: '18', address: 'Space Needle, Seattle, WA', displayName: 'Space Needle', description: 'Seattle Center, Seattle, WA', latitude: 47.6205, longitude: -122.3493 },
  { id: '19', address: 'Pike Place Market, Seattle, WA', displayName: 'Pike Place Market', description: 'Downtown Seattle, WA', latitude: 47.6097, longitude: -122.3331 },
  
  // Boston
  { id: '20', address: 'Fenway Park, Boston, MA', displayName: 'Fenway Park', description: 'Boston, MA', latitude: 42.3467, longitude: -71.0972 },
  { id: '21', address: 'Logan Airport, Boston, MA', displayName: 'Logan International Airport', description: 'Boston, MA', latitude: 42.3656, longitude: -71.0096 },
];

export const searchLocations = async (query: string): Promise<LocationSuggestion[]> => {
  if (query.length < 2) {
    return [];
  }

  try {
    const predictions = await getPlacePredictions(query);
    
    if (predictions.length > 0) {
      return predictions.map(prediction => ({
        id: prediction.place_id,
        address: prediction.description,
        displayName: prediction.structured_formatting.main_text,
        description: prediction.structured_formatting.secondary_text,
      }));
    }
  } catch (error) {
    console.warn('Failed to get Google Places predictions, falling back to mock data:', error);
  }

  await new Promise(resolve => setTimeout(resolve, 200));

  const lowerQuery = query.toLowerCase();
  const filtered = mockLocations.filter(location =>
    location.displayName.toLowerCase().includes(lowerQuery) ||
    location.address.toLowerCase().includes(lowerQuery) ||
    location.description.toLowerCase().includes(lowerQuery)
  );

  return filtered.slice(0, 5);
};

export const getLocationDetails = async (placeId: string): Promise<LocationSuggestion | null> => {
  try {
    const details = await getPlaceDetails(placeId);
    if (details) {
      return {
        id: placeId,
        address: details.address,
        displayName: details.address.split(',')[0],
        description: details.address.split(',').slice(1).join(',').trim(),
        latitude: details.lat,
        longitude: details.lng,
      };
    }
  } catch (error) {
    console.warn('Failed to get place details:', error);
  }
  
  return null;
};