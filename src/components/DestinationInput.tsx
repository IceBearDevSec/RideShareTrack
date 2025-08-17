import React, { useState } from 'react';
import { Location } from '../types';
import LocationAutocomplete from './LocationAutocomplete';
import { LocationSuggestion } from '../services/locationService';

interface DestinationInputProps {
  onSearch: (from: Location, to: Location) => void;
  loading: boolean;
}

const DestinationInput: React.FC<DestinationInputProps> = ({ onSearch, loading }) => {
  const [fromAddress, setFromAddress] = useState('');
  const [toAddress, setToAddress] = useState('');
  const [fromLocation, setFromLocation] = useState<LocationSuggestion | null>(null);
  const [toLocation, setToLocation] = useState<LocationSuggestion | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fromAddress.trim() && toAddress.trim()) {
      const fromData: Location = fromLocation 
        ? { address: fromLocation.address, latitude: fromLocation.latitude, longitude: fromLocation.longitude }
        : { address: fromAddress.trim() };
      
      const toData: Location = toLocation 
        ? { address: toLocation.address, latitude: toLocation.latitude, longitude: toLocation.longitude }
        : { address: toAddress.trim() };

      onSearch(fromData, toData);
    }
  };

  const handleFromLocationSelect = (location: LocationSuggestion) => {
    setFromLocation(location);
  };

  const handleToLocationSelect = (location: LocationSuggestion) => {
    setToLocation(location);
  };

  return (
    <div className="card">
      <form onSubmit={handleSubmit}>
        <LocationAutocomplete
          id="from"
          label="Pick-up Location"
          placeholder="Enter your starting location..."
          value={fromAddress}
          onChange={setFromAddress}
          onLocationSelect={handleFromLocationSelect}
          disabled={loading}
        />

        <LocationAutocomplete
          id="to"
          label="Destination"
          placeholder="Where are you going?"
          value={toAddress}
          onChange={setToAddress}
          onLocationSelect={handleToLocationSelect}
          disabled={loading}
        />

        <button
          type="submit"
          className="button"
          disabled={loading || !fromAddress.trim() || !toAddress.trim()}
        >
          {loading ? 'Finding Rides...' : 'Compare Ride Costs'}
        </button>
      </form>
    </div>
  );
};

export default DestinationInput;