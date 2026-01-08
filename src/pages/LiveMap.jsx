import { useState, useCallback, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow, DirectionsRenderer, TrafficLayer } from '@react-google-maps/api';
import Card from '../components/Card';
import Loading from '../components/Loading';
import { MapPin, Navigation, Layers, Home as HomeIcon, AlertTriangle } from 'lucide-react';

const containerStyle = {
  width: '100%',
  height: '600px',
  borderRadius: '12px'
};

const defaultCenter = {
  lat: 37.7749,
  lng: -122.4194
};

const LiveMap = () => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''
  });

  const [map, setMap] = useState(null);
  const [center, setCenter] = useState(defaultCenter);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [showTraffic, setShowTraffic] = useState(true);
  const [directions, setDirections] = useState(null);
  const [userLocation, setUserLocation] = useState(null);

  // Mock shelter locations
  const shelters = [
    { id: 1, name: 'Central Emergency Shelter', lat: 37.7849, lng: -122.4094, capacity: 500, available: 234, type: 'shelter' },
    { id: 2, name: 'North District Shelter', lat: 37.7949, lng: -122.4294, capacity: 300, available: 156, type: 'shelter' },
    { id: 3, name: 'Community Center Shelter', lat: 37.7649, lng: -122.4394, capacity: 400, available: 287, type: 'shelter' },
  ];

  // Mock hazard zones
  const hazards = [
    { id: 1, name: 'Wildfire Zone A', lat: 37.7549, lng: -122.4494, severity: 'critical', type: 'hazard' },
    { id: 2, name: 'Flood Risk Area', lat: 37.8049, lng: -122.3994, severity: 'warning', type: 'hazard' },
  ];

  const allMarkers = [...shelters, ...hazards];

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const pos = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(pos);
          setCenter(pos);
        },
        () => {
          console.log('Error: The Geolocation service failed.');
        }
      );
    }
  }, []);

  const onLoad = useCallback((map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  const getDirections = (destination) => {
    if (!userLocation) {
      alert('Please enable location services');
      return;
    }

    const directionsService = new google.maps.DirectionsService();
    directionsService.route(
      {
        origin: userLocation,
        destination: { lat: destination.lat, lng: destination.lng },
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === 'OK') {
          setDirections(result);
        } else {
          console.error('Directions request failed:', status);
        }
      }
    );
  };

  const getMarkerIcon = (marker) => {
    if (marker.type === 'shelter') {
      return {
        path: google.maps.SymbolPath.CIRCLE,
        fillColor: '#34a853',
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2,
        scale: 10,
      };
    } else {
      return {
        path: google.maps.SymbolPath.CIRCLE,
        fillColor: marker.severity === 'critical' ? '#ea4335' : '#fbbc04',
        fillOpacity: 0.8,
        strokeColor: '#fff',
        strokeWeight: 2,
        scale: 12,
      };
    }
  };

  if (!isLoaded) {
    return <Loading message="Loading map..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Live Map</h1>
          <p className="text-gray-600 text-sm mt-1">Real-time evacuation routes, shelters, and hazard zones</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setShowTraffic(!showTraffic)}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors ${
              showTraffic ? 'bg-primary text-white' : 'bg-white border border-gray-300 text-gray-700'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span className="text-sm">Traffic</span>
          </button>
          <button
            onClick={() => {
              if (userLocation) {
                setCenter(userLocation);
                map?.panTo(userLocation);
              }
            }}
            className="btn-primary flex items-center space-x-2"
          >
            <Navigation className="w-4 h-4" />
            <span className="text-sm">My Location</span>
          </button>
        </div>
      </div>

      {/* Map Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-3 rounded-lg">
              <HomeIcon className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Active Shelters</p>
              <p className="text-xl font-bold">{shelters.length}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center space-x-3">
            <div className="bg-red-100 p-3 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-danger" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Hazard Zones</p>
              <p className="text-xl font-bold">{hazards.length}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-3 rounded-lg">
              <MapPin className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Available Capacity</p>
              <p className="text-xl font-bold">{shelters.reduce((sum, s) => sum + s.available, 0)}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Map Container */}
      <Card className="p-0 overflow-hidden">
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={13}
          onLoad={onLoad}
          onUnmount={onUnmount}
          options={{
            streetViewControl: false,
            mapTypeControl: true,
            fullscreenControl: true,
          }}
        >
          {/* User Location Marker */}
          {userLocation && (
            <Marker
              position={userLocation}
              icon={{
                path: google.maps.SymbolPath.CIRCLE,
                fillColor: '#4285f4',
                fillOpacity: 1,
                strokeColor: '#fff',
                strokeWeight: 3,
                scale: 8,
              }}
              title="Your Location"
            />
          )}

          {/* Shelter and Hazard Markers */}
          {allMarkers.map((marker) => (
            <Marker
              key={`${marker.type}-${marker.id}`}
              position={{ lat: marker.lat, lng: marker.lng }}
              onClick={() => setSelectedMarker(marker)}
              icon={getMarkerIcon(marker)}
            />
          ))}

          {/* Info Window */}
          {selectedMarker && (
            <InfoWindow
              position={{ lat: selectedMarker.lat, lng: selectedMarker.lng }}
              onCloseClick={() => setSelectedMarker(null)}
            >
              <div className="p-2 max-w-xs">
                <h3 className="font-bold text-gray-900 mb-2">{selectedMarker.name}</h3>
                {selectedMarker.type === 'shelter' ? (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Capacity:</span>
                      <span className="font-semibold">{selectedMarker.capacity}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Available:</span>
                      <span className="font-semibold text-success">{selectedMarker.available}</span>
                    </div>
                    <button
                      onClick={() => getDirections(selectedMarker)}
                      className="w-full mt-2 bg-primary text-white px-3 py-2 rounded text-sm font-medium hover:bg-blue-600"
                    >
                      Get Directions
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className={`badge-${selectedMarker.severity === 'critical' ? 'danger' : 'warning'}`}>
                      {selectedMarker.severity.toUpperCase()}
                    </span>
                    <p className="text-sm text-gray-700 mt-2">Avoid this area. Follow evacuation instructions.</p>
                  </div>
                )}
              </div>
            </InfoWindow>
          )}

          {/* Traffic Layer */}
          {showTraffic && <TrafficLayer />}

          {/* Directions */}
          {directions && <DirectionsRenderer directions={directions} />}
        </GoogleMap>
      </Card>

      {/* Legend */}
      <Card>
        <h3 className="font-semibold mb-3">Map Legend</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-success rounded-full"></div>
            <span>Emergency Shelters</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-danger rounded-full"></div>
            <span>Critical Hazard Zones</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-warning rounded-full"></div>
            <span>Warning Areas</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default LiveMap;
