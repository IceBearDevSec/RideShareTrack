import React, { useState, useEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import { searchLocations, LocationSuggestion, getLocationDetails } from '../services/locationService';

interface LocationAutocompleteProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onLocationSelect: (location: LocationSuggestion) => void;
  disabled?: boolean;
}

const LocationAutocomplete: React.FC<LocationAutocompleteProps> = ({
  id,
  label,
  placeholder,
  value,
  onChange,
  onLocationSelect,
  disabled = false,
}) => {
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (value.length >= 2) {
        setLoading(true);
        try {
          const results = await searchLocations(value);
          setSuggestions(results);
          setShowSuggestions(true);
        } catch (error) {
          console.error('Error searching locations:', error);
        } finally {
          setLoading(false);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(searchTimeout);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleSuggestionClick = async (suggestion: LocationSuggestion) => {
    onChange(suggestion.address);
    
    // If this is a Google Places prediction, get full details including coordinates
    if (suggestion.id.startsWith('place_id')) {
      const details = await getLocationDetails(suggestion.id);
      if (details) {
        onLocationSelect(details);
      } else {
        onLocationSelect(suggestion);
      }
    } else {
      onLocationSelect(suggestion);
    }
    
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const handleInputFocus = () => {
    if (suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  return (
    <div className="form-group" ref={containerRef}>
      <label htmlFor={id}>
        <MapPin size={16} style={{ display: 'inline-block', marginRight: '8px' }} />
        {label}
      </label>
      <div className="autocomplete-container">
        <input
          ref={inputRef}
          id={id}
          type="text"
          className="input"
          placeholder={placeholder}
          value={value}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          disabled={disabled}
          autoComplete="off"
        />
        
        {showSuggestions && (suggestions.length > 0 || loading) && (
          <div className="autocomplete-dropdown">
            {loading && (
              <div className="autocomplete-item loading-item">
                Searching locations...
              </div>
            )}
            
            {!loading && suggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className="autocomplete-item"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                <div className="suggestion-content">
                  <div className="suggestion-name">{suggestion.displayName}</div>
                  <div className="suggestion-description">{suggestion.description}</div>
                </div>
              </div>
            ))}
            
            {!loading && suggestions.length === 0 && value.length >= 2 && (
              <div className="autocomplete-item no-results">
                No locations found
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationAutocomplete;