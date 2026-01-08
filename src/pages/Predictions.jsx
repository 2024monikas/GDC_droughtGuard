import { useState } from 'react';
import Card from '../components/Card';
import { 
  LineChart, 
  Line, 
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  CloudRain, 
  Flame, 
  Wind,
  Activity,
  AlertTriangle,
  MapPin
} from 'lucide-react';

const Predictions = () => {
  const [timeRange, setTimeRange] = useState('7days');

  // Mock prediction data
  const riskTrendData = [
    { date: 'Jan 1', wildfire: 45, flood: 30, storm: 25 },
    { date: 'Jan 2', wildfire: 52, flood: 28, storm: 30 },
    { date: 'Jan 3', wildfire: 61, flood: 35, storm: 28 },
    { date: 'Jan 4', wildfire: 73, flood: 42, storm: 35 },
    { date: 'Jan 5', wildfire: 85, flood: 48, storm: 40 },
    { date: 'Jan 6', wildfire: 78, flood: 55, storm: 45 },
    { date: 'Jan 7', wildfire: 70, flood: 60, storm: 50 }
  ];

  const disasterTypeDistribution = [
    { name: 'Wildfires', value: 35, color: '#ea4335' },
    { name: 'Floods', value: 28, color: '#4285f4' },
    { name: 'Storms', value: 20, color: '#fbbc04' },
    { name: 'Earthquakes', value: 12, color: '#34a853' },
    { name: 'Other', value: 5, color: '#9e9e9e' }
  ];

  const zoneRiskData = [
    { zone: 'Zone A', risk: 85, affected: 2500 },
    { zone: 'Zone B', risk: 65, affected: 1800 },
    { zone: 'Zone C', risk: 45, affected: 1200 },
    { zone: 'Zone D', risk: 30, affected: 800 },
    { zone: 'Zone E', risk: 20, affected: 400 }
  ];

  const aiPredictions = [
    {
      id: 1,
      type: 'wildfire',
      icon: Flame,
      title: 'High Wildfire Risk',
      location: 'Northern District',
      probability: 85,
      timeframe: 'Next 48 hours',
      severity: 'critical',
      factors: ['High temperatures', 'Low humidity', 'Strong winds', 'Dry vegetation']
    },
    {
      id: 2,
      type: 'flood',
      icon: CloudRain,
      title: 'Flood Risk Increasing',
      location: 'River Valley',
      probability: 65,
      timeframe: 'Next 72 hours',
      severity: 'warning',
      factors: ['Heavy rainfall forecast', 'River levels rising', 'Saturated ground']
    },
    {
      id: 3,
      type: 'storm',
      icon: Wind,
      title: 'Severe Storm Warning',
      location: 'Coastal Areas',
      probability: 55,
      timeframe: 'Next 24 hours',
      severity: 'warning',
      factors: ['Low pressure system', 'High wind speeds', 'Storm surge potential']
    }
  ];

  const getSeverityColor = (severity) => {
    const colors = {
      critical: 'text-danger',
      warning: 'text-warning',
      moderate: 'text-yellow-600',
      low: 'text-success'
    };
    return colors[severity] || colors.moderate;
  };

  const getRiskColor = (risk) => {
    if (risk >= 70) return '#ea4335';
    if (risk >= 50) return '#fbbc04';
    if (risk >= 30) return '#34a853';
    return '#4285f4';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <TrendingUp className="w-7 h-7 mr-2" />
            AI Predictions & Risk Analysis
          </h1>
          <p className="text-gray-600 text-sm mt-1">Machine learning-powered disaster forecasting</p>
        </div>
        <div className="flex space-x-2">
          {['24hrs', '7days', '30days'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                timeRange === range
                  ? 'bg-primary text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {range === '24hrs' ? '24 Hours' : range === '7days' ? '7 Days' : '30 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* AI Predictions Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {aiPredictions.map((prediction) => {
          const Icon = prediction.icon;
          return (
            <Card key={prediction.id} className="hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className={`p-3 rounded-lg ${
                  prediction.severity === 'critical' ? 'bg-red-100' : 'bg-yellow-100'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    prediction.severity === 'critical' ? 'text-danger' : 'text-warning'
                  }`} />
                </div>
                <span className={`badge-${prediction.severity === 'critical' ? 'danger' : 'warning'}`}>
                  {prediction.probability}% probability
                </span>
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{prediction.title}</h3>
              <p className="text-sm text-gray-600 flex items-center mb-3">
                <MapPin className="w-4 h-4 mr-1" />
                {prediction.location}
              </p>
              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                <p className="text-xs text-gray-600 mb-1">Timeframe</p>
                <p className="font-semibold text-sm">{prediction.timeframe}</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-2">Contributing Factors:</p>
                <div className="flex flex-wrap gap-1">
                  {prediction.factors.map((factor, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                      {factor}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Risk Trend Chart */}
      <Card>
        <h2 className="text-lg font-semibold mb-4">Risk Trend Analysis</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={riskTrendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="wildfire" 
              stackId="1"
              stroke="#ea4335" 
              fill="#ea4335"
              fillOpacity={0.6}
              name="Wildfire Risk"
            />
            <Area 
              type="monotone" 
              dataKey="flood" 
              stackId="1"
              stroke="#4285f4" 
              fill="#4285f4"
              fillOpacity={0.6}
              name="Flood Risk"
            />
            <Area 
              type="monotone" 
              dataKey="storm" 
              stackId="1"
              stroke="#fbbc04" 
              fill="#fbbc04"
              fillOpacity={0.6}
              name="Storm Risk"
            />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Zone Risk Levels */}
        <Card>
          <h2 className="text-lg font-semibold mb-4">Risk by Zone</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={zoneRiskData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="zone" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar 
                dataKey="risk" 
                name="Risk Level (%)"
                fill="#4285f4"
                radius={[8, 8, 0, 0]}
              >
                {zoneRiskData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getRiskColor(entry.risk)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Disaster Type Distribution */}
        <Card>
          <h2 className="text-lg font-semibold mb-4">Disaster Type Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={disasterTypeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {disasterTypeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Risk Zones Table */}
      <Card>
        <h2 className="text-lg font-semibold mb-4">Detailed Zone Analysis</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Zone</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Risk Level</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">People Affected</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {zoneRiskData.map((zone) => (
                <tr key={zone.zone} className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{zone.zone}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 max-w-[100px]">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${zone.risk}%`,
                            backgroundColor: getRiskColor(zone.risk)
                          }}
                        />
                      </div>
                      <span className="text-sm font-semibold">{zone.risk}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-gray-700">{zone.affected.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className={`badge-${
                      zone.risk >= 70 ? 'danger' : 
                      zone.risk >= 50 ? 'warning' : 
                      zone.risk >= 30 ? 'info' : 'success'
                    }`}>
                      {zone.risk >= 70 ? 'CRITICAL' : 
                       zone.risk >= 50 ? 'HIGH' : 
                       zone.risk >= 30 ? 'MODERATE' : 'LOW'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* AI Model Info */}
      <Card className="bg-blue-50 border-2 border-blue-200">
        <div className="flex items-start space-x-3">
          <Activity className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">About AI Predictions</h3>
            <p className="text-sm text-gray-700">
              Predictions are generated using machine learning models trained on historical disaster data, 
              weather patterns, geographical factors, and real-time sensor data. Accuracy: 87% for 48-hour 
              forecasts. Last model update: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Predictions;
