import React from 'react';
import { Car, Clock } from 'lucide-react';
import { RideOption } from '../types';

interface RideResultsProps {
  rides: RideOption[];
}

const RideResults: React.FC<RideResultsProps> = ({ rides }) => {
  if (rides.length === 0) {
    return null;
  }

  const cheapestPrice = Math.min(...rides.map(ride => ride.price));

  return (
    <div className="results">
      <div className="card">
        <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>
          <Car size={20} style={{ display: 'inline-block', marginRight: '8px' }} />
          Available Rides
        </h2>
        
        {rides.map((ride, index) => (
          <div key={`${ride.provider}-${ride.service}`} className="ride-option">
            <div className="ride-info">
              <div className={`ride-logo ${ride.provider}`}>
                {ride.provider === 'uber' ? 'U' : 'L'}
              </div>
              <div className="ride-details">
                <h3>{ride.service}</h3>
                <p>
                  <Clock size={14} style={{ display: 'inline-block', marginRight: '4px' }} />
                  {ride.estimatedTime} • {ride.distance}
                </p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {ride.price === cheapestPrice && rides.length > 1 && (
                <span className="savings">Best Price</span>
              )}
              <div className="ride-price">${ride.price.toFixed(2)}</div>
            </div>
          </div>
        ))}
        
        {rides.length > 1 && (
          <div style={{ 
            marginTop: '16px', 
            padding: '12px', 
            backgroundColor: '#ecf0f1', 
            borderRadius: '8px',
            fontSize: '14px',
            color: '#7f8c8d'
          }}>
            💡 Tip: Prices may vary based on demand and time of day. The cheapest option is highlighted above.
          </div>
        )}
      </div>
    </div>
  );
};

export default RideResults;