import { useEffect, useState } from 'react';
import Card from '../components/Card';
import StatCard from '../components/StatCard';
import { 
  Droplets,
  CloudRain,
  TrendingUp,
  Users,
  AlertTriangle,
  Leaf,
  Sun,
  Wind,
  Calendar,
  MessageSquare,
  ThermometerSun,
  Waves
} from 'lucide-react';
import { format } from 'date-fns';

const FarmerDashboard = () => {
  const [farmerData, setFarmerData] = useState({
    name: 'Farmer',
    location: 'Tamil Nadu',
    landArea: '5 acres'
  });
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWeatherData();
  }, []);

  const fetchWeatherData = async () => {
    try {
      const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'demo';
      // Using coordinates for Tamil Nadu (you can make this dynamic based on user location)
      const lat = 10.7905;
      const lon = 78.7047;
      
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      
      if (response.ok) {
        const data = await response.json();
        setWeatherData(data);
      } else {
        // Use mock data if API fails
        setWeatherData(getMockWeatherData());
      }
    } catch (error) {
      console.error('Weather API error:', error);
      setWeatherData(getMockWeatherData());
    } finally {
      setLoading(false);
    }
  };

  const getMockWeatherData = () => ({
    list: [
      { dt: Date.now() / 1000, main: { temp: 32, humidity: 45 }, weather: [{ main: 'Clear', icon: '01d' }], pop: 0.2 },
      { dt: Date.now() / 1000 + 86400, main: { temp: 32, humidity: 45 }, weather: [{ main: 'Clear', icon: '01d' }], pop: 0.2 },
      { dt: Date.now() / 1000 + 172800, main: { temp: 32, humidity: 45 }, weather: [{ main: 'Clear', icon: '01d' }], pop: 0.2 },
      { dt: Date.now() / 1000 + 259200, main: { temp: 32, humidity: 48 }, weather: [{ main: 'Clear', icon: '01d' }], pop: 0.2 },
      { dt: Date.now() / 1000 + 345600, main: { temp: 32, humidity: 50 }, weather: [{ main: 'Clear', icon: '01d' }], pop: 0.2 },
      { dt: Date.now() / 1000 + 432000, main: { temp: 32, humidity: 48 }, weather: [{ main: 'Clear', icon: '01d' }], pop: 0.2 },
      { dt: Date.now() / 1000 + 518400, main: { temp: 32, humidity: 45 }, weather: [{ main: 'Clear', icon: '01d' }], pop: 0.2 }
    ]
  });

  const getDailyForecast = () => {
    if (!weatherData) return [];
    
    // Get one forecast per day (taking noon forecast)
    const dailyData = [];
    const processedDays = new Set();
    
    weatherData.list.forEach((item) => {
      const date = new Date(item.dt * 1000);
      const dayKey = date.toDateString();
      
      if (!processedDays.has(dayKey) && dailyData.length < 7) {
        processedDays.add(dayKey);
        dailyData.push({
          day: format(date, 'EEE'),
          temp: Math.round(item.main.temp),
          humidity: item.main.humidity,
          rainfall: Math.round((item.pop || 0) * 100), // probability of precipitation
          weather: item.weather[0].main,
          icon: item.weather[0].icon
        });
      }
    });
    
    return dailyData;
  };

  const getWeatherIcon = (iconCode) => {
    const iconMap = {
      '01d': '☀️', '01n': '🌙',
      '02d': '⛅', '02n': '☁️',
      '03d': '☁️', '03n': '☁️',
      '04d': '☁️', '04n': '☁️',
      '09d': '🌧️', '09n': '🌧️',
      '10d': '🌦️', '10n': '🌧️',
      '11d': '⛈️', '11n': '⛈️',
      '13d': '❄️', '13n': '❄️',
      '50d': '🌫️', '50n': '🌫️'
    };
    return iconMap[iconCode] || '☀️';
  };

  const dailyForecast = getDailyForecast();

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {farmerData.name}! 🌾</h1>
            <p className="opacity-90">
              {farmerData.location} • {farmerData.landArea} • {format(new Date(), 'EEEE, MMMM dd, yyyy')}
            </p>
          </div>
          <button className="bg-white text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center space-x-2">
            <MessageSquare className="w-5 h-5" />
            <span>Chat with DroughtAware</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Droplets}
          label="PDSI Value"
          value="-2.3"
          color="warning"
          trend={{ value: 'Moderate Drought', positive: false }}
        />
        <StatCard
          icon={ThermometerSun}
          label="Drought Severity"
          value="High"
          color="danger"
          trend={{ value: '15% worse than last month', positive: false }}
        />
        <StatCard
          icon={Waves}
          label="Soil Moisture"
          value="32%"
          color="warning"
          trend={{ value: 'Low', positive: false }}
        />
        <StatCard
          icon={Sun}
          label="Temperature"
          value={dailyForecast[0]?.temp ? `${dailyForecast[0].temp}°C` : '32°C'}
          color="warning"
        />
      </div>

      {/* Weather Forecast */}
      <Card>
        <h2 className="text-lg font-semibold mb-4">7-Day Weather Forecast</h2>
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto"></div>
            <p className="text-gray-600 mt-3">Loading weather data...</p>
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-2">
            {dailyForecast.map((day, idx) => (
              <div key={idx} className="bg-gray-50 rounded-lg p-3 text-center hover:bg-gray-100 transition-colors">
                <p className="text-xs text-gray-600 mb-2 font-medium">{day.day}</p>
                <div className="text-3xl mb-2">{getWeatherIcon(day.icon)}</div>
                <p className="text-sm font-bold text-gray-900">{day.temp}°C</p>
                <p className="text-xs text-blue-600 mt-1">{day.rainfall}mm</p>
                <p className="text-xs text-gray-500 mt-1">{day.humidity}%</p>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Government Schemes */}
      <Card>
        <h2 className="text-lg font-semibold mb-4">Available Government Schemes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-green-200 rounded-lg p-4 hover:border-green-500 transition-colors cursor-pointer">
            <h3 className="font-semibold text-gray-900 mb-2">PM-KISAN Scheme</h3>
            <p className="text-sm text-gray-600 mb-3">₹6000/year direct benefit transfer</p>
            <button className="text-green-600 text-sm font-medium hover:underline">Apply Now →</button>
          </div>
          <div className="border border-blue-200 rounded-lg p-4 hover:border-blue-500 transition-colors cursor-pointer">
            <h3 className="font-semibold text-gray-900 mb-2">Crop Insurance</h3>
            <p className="text-sm text-gray-600 mb-3">Protect your crops from weather risks</p>
            <button className="text-blue-600 text-sm font-medium hover:underline">Learn More →</button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default FarmerDashboard;
