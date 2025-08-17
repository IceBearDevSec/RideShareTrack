# 🚗 RideShare Track

A modern ride sharing cost comparison app that helps you compare prices between Uber and Lyft with real-time data and interactive mapping.

## Features

- 🔍 **Smart Location Search**: Google Places API integration for accurate address autocomplete
- 🗺️ **Interactive Maps**: Visual route display with pickup and destination markers
- 💰 **Price Comparison**: Side-by-side comparison of Uber and Lyft pricing
- 📍 **Real Distance Calculations**: Accurate pricing based on Google Maps distance matrix
- ⚡ **Fast & Responsive**: Modern React interface with TypeScript
- 🔄 **Fallback Support**: Works with mock data when APIs are unavailable

## Setup

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Google Maps API key (optional but recommended)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd RideShareTrack
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Add your Google Maps API key to the `.env` file:
```
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
```

### Google Maps API Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/google/maps-apis)
2. Create a new project or select existing one
3. Enable the following APIs:
   - Maps JavaScript API
   - Places API  
   - Distance Matrix API
4. Create an API key and add it to your `.env` file

### Running the App

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

## Usage

1. Enter your pickup location in the first input field
2. Enter your destination in the second input field
3. Click "Compare Ride Costs" to see pricing options
4. View the interactive map showing your route
5. Compare prices across different ride types from Uber and Lyft

## Technology Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Mapping**: Google Maps JavaScript API
- **Location Services**: Google Places API
- **Styling**: CSS3 with custom design system
- **Icons**: Lucide React

## API Integration

### Current Implementation
- ✅ Google Places Autocomplete
- ✅ Google Maps Distance Matrix
- ✅ Interactive route visualization
- ✅ Mock pricing simulation

### Future Enhancements
- 🔄 Real Uber API integration
- 🔄 Real Lyft API integration
- 🔄 Live pricing updates
- 🔄 Ride booking functionality

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

### Project Structure

```
src/
├── components/          # React components
│   ├── DestinationInput.tsx
│   ├── LocationAutocomplete.tsx
│   ├── MapView.tsx
│   └── RideResults.tsx
├── services/           # API services
│   ├── googleMapsService.ts
│   ├── locationService.ts
│   └── rideService.ts
├── types/              # TypeScript types
└── App.tsx            # Main app component
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details