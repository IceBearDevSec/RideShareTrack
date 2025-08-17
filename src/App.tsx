import React, { useState } from 'react';
import DestinationInput from './components/DestinationInput';
import RideResults from './components/RideResults';
import MapView from './components/MapView';
import { getRideOptions } from './services/rideService';
import { RideOption, Location } from './types';

function App() {
  const [rides, setRides] = useState<RideOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fromLocation, setFromLocation] = useState<Location | null>(null);
  const [toLocation, setToLocation] = useState<Location | null>(null);

  const handleSearch = async (from: Location, to: Location) => {
    setLoading(true);
    setError(null);
    setRides([]);
    setFromLocation(from);
    setToLocation(to);

    try {
      const rideOptions = await getRideOptions({ from, to });
      setRides(rideOptions);
    } catch (err) {
      setError('Unable to fetch ride options. Please try again.');
      console.error('Error fetching rides:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🚗 RideShare Track</h1>
        <p>Compare ride costs from Uber and Lyft</p>
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <DestinationInput onSearch={handleSearch} loading={loading} />

      {loading && (
        <div className="loading">
          <div>🔍 Searching for the best ride options...</div>
        </div>
      )}

      {(fromLocation && toLocation) && (
        <MapView from={fromLocation} to={toLocation} />
      )}

      <RideResults rides={rides} />
    </div>
  );
}

export default App;