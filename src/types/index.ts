export interface RideOption {
  provider: 'uber' | 'lyft';
  service: string;
  price: number;
  estimatedTime: string;
  distance: string;
}

export interface Location {
  address: string;
  latitude?: number;
  longitude?: number;
}

export interface RideRequest {
  from: Location;
  to: Location;
}