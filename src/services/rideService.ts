import { RideOption, RideRequest } from '../types';
import { calculateDistance as getGoogleDistance } from './googleMapsService';

const calculateDistanceFallback = (from: string, to: string): number => {
  const hash = from.length + to.length;
  return Math.max(1, (hash % 50) + 1);
};

const getDistanceAndDuration = async (request: RideRequest): Promise<{ distance: number; duration: number }> => {
  if (request.from.latitude && request.from.longitude && request.to.latitude && request.to.longitude) {
    try {
      const result = await getGoogleDistance(
        { lat: request.from.latitude, lng: request.from.longitude },
        { lat: request.to.latitude, lng: request.to.longitude }
      );
      
      if (result) {
        return { distance: result.distance, duration: result.duration };
      }
    } catch (error) {
      console.warn('Failed to get real distance, using fallback:', error);
    }
  }
  
  const fallbackDistance = calculateDistanceFallback(request.from.address, request.to.address);
  return { 
    distance: fallbackDistance, 
    duration: Math.round((fallbackDistance / 25) * 60) // Assume 25 mph average speed
  };
};

const calculatePrice = (distance: number, multiplier: number): number => {
  const basePrice = 3.50;
  const perMileRate = 2.25;
  const surge = 1 + (Math.random() * 0.8);
  
  return Math.round((basePrice + (distance * perMileRate * multiplier)) * surge * 100) / 100;
};

const generateEstimatedTime = (duration: number): string => {
  const arrivalTime = Math.round(3 + Math.random() * 7);
  const tripTime = Math.round(duration);
  
  return `${arrivalTime} min pickup • ${tripTime} min trip`;
};

export const getRideOptions = async (request: RideRequest): Promise<RideOption[]> => {
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
  
  const { distance, duration } = await getDistanceAndDuration(request);
  const distanceStr = `${distance.toFixed(1)} miles`;
  
  const uberOptions: RideOption[] = [
    {
      provider: 'uber',
      service: 'UberX',
      price: calculatePrice(distance, 1.0),
      estimatedTime: generateEstimatedTime(duration),
      distance: distanceStr,
    },
    {
      provider: 'uber',
      service: 'Uber Comfort',
      price: calculatePrice(distance, 1.3),
      estimatedTime: generateEstimatedTime(duration),
      distance: distanceStr,
    },
    {
      provider: 'uber',
      service: 'Uber XL',
      price: calculatePrice(distance, 1.8),
      estimatedTime: generateEstimatedTime(duration),
      distance: distanceStr,
    },
  ];
  
  const lyftOptions: RideOption[] = [
    {
      provider: 'lyft',
      service: 'Lyft',
      price: calculatePrice(distance, 0.95),
      estimatedTime: generateEstimatedTime(duration),
      distance: distanceStr,
    },
    {
      provider: 'lyft',
      service: 'Lyft Plus',
      price: calculatePrice(distance, 1.4),
      estimatedTime: generateEstimatedTime(duration),
      distance: distanceStr,
    },
    {
      provider: 'lyft',
      service: 'Lyft XL',
      price: calculatePrice(distance, 1.7),
      estimatedTime: generateEstimatedTime(duration),
      distance: distanceStr,
    },
  ];
  
  const allOptions = [...uberOptions, ...lyftOptions];
  return allOptions.sort((a, b) => a.price - b.price);
};