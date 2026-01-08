import { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase';
import Card from '../components/Card';
import StatCard from '../components/StatCard';
import Alert from '../components/Alert';
import Loading from '../components/Loading';
import { 
  AlertTriangle, 
  MapPin, 
  Phone, 
  Navigation, 
  Shield,
  Users,
  Radio,
  Clock
} from 'lucide-react';
import { format } from 'date-fns';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [riskLevel, setRiskLevel] = useState('moderate');
  const [activeAlerts, setActiveAlerts] = useState([]);
  const [stats, setStats] = useState({
    activeDisasters: 0,
    affectedAreas: 0,
    activeShelters: 0,
    peopleEvacuated: 0
  });

  useEffect(() => {
    // Simulate initial data load
    setTimeout(() => {
      setLoading(false);
    }, 1000);

    // Listen to Firebase for real-time updates
    const alertsRef = ref(database, 'alerts');
    const unsubscribe = onValue(alertsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const alertsList = Object.values(data).slice(0, 5);
        setActiveAlerts(alertsList);
      }
    });

    // Mock stats (replace with real Firebase data)
    setStats({
      activeDisasters: 3,
      affectedAreas: 12,
      activeShelters: 45,
      peopleEvacuated: 2847
    });

    return () => unsubscribe();
  }, []);

  const getRiskLevelConfig = (level) => {
    const configs = {
      critical: { color: 'danger', label: 'CRITICAL', icon: AlertTriangle },
      high: { color: 'danger', label: 'HIGH', icon: AlertTriangle },
      moderate: { color: 'warning', label: 'MODERATE', icon: Shield },
      low: { color: 'success', label: 'LOW', icon: Shield }
    };
    return configs[level] || configs.moderate;
  };

  const quickActions = [
    { icon: MapPin, label: 'Find Shelter', path: '/resources', color: 'bg-blue-500' },
    { icon: Phone, label: 'Emergency Call', path: 'tel:911', color: 'bg-red-500' },
    { icon: Navigation, label: 'Evacuation Routes', path: '/map', color: 'bg-green-500' },
    { icon: Radio, label: 'Live Updates', path: '/alerts', color: 'bg-purple-500' }
  ];

  const mockAlerts = [
    {
      id: 1,
      type: 'critical',
      title: 'Wildfire Alert - Zone A',
      location: 'Northern District',
      time: new Date(Date.now() - 1000 * 60 * 15),
      distance: '2.3 km away'
    },
    {
      id: 2,
      type: 'warning',
      title: 'Flood Warning',
      location: 'River Valley Area',
      time: new Date(Date.now() - 1000 * 60 * 45),
      distance: '5.8 km away'
    },
    {
      id: 3,
      type: 'info',
      title: 'Shelter Capacity Update',
      location: 'Central District',
      time: new Date(Date.now() - 1000 * 60 * 120),
      distance: '1.2 km away'
    }
  ];

  if (loading) {
    return <Loading message="Loading dashboard..." />;
  }

  const riskConfig = getRiskLevelConfig(riskLevel);

  return (
    <div className="space-y-6">
      {/* Risk Level Banner */}
      <div className={`bg-${riskConfig.color} rounded-xl p-6 text-white`}>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-4">
            <div className="bg-white/20 p-4 rounded-xl backdrop-blur-sm">
              <riskConfig.icon className="w-8 h-8" />
            </div>
            <div>
              <p className="text-sm font-medium opacity-90">Current Risk Level</p>
              <h1 className="text-3xl font-bold">{riskConfig.label}</h1>
              <p className="text-sm opacity-90 mt-1">Last updated: {format(new Date(), 'PPp')}</p>
            </div>
          </div>
          <button className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            View Details
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={AlertTriangle}
          label="Active Disasters"
          value={stats.activeDisasters}
          color="danger"
        />
        <StatCard
          icon={MapPin}
          label="Affected Areas"
          value={stats.affectedAreas}
          color="warning"
        />
        <StatCard
          icon={Shield}
          label="Active Shelters"
          value={stats.activeShelters}
          color="success"
        />
        <StatCard
          icon={Users}
          label="People Evacuated"
          value={stats.peopleEvacuated.toLocaleString()}
          color="primary"
        />
      </div>

      {/* Quick Actions */}
      <Card>
        <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => {
                if (action.path.startsWith('tel:')) {
                  window.location.href = action.path;
                } else {
                  window.location.href = action.path;
                }
              }}
              className={`${action.color} text-white p-4 rounded-lg hover:opacity-90 transition-opacity flex flex-col items-center justify-center space-y-2 min-h-[100px]`}
            >
              <action.icon className="w-6 h-6" />
              <span className="text-sm font-medium text-center">{action.label}</span>
            </button>
          ))}
        </div>
      </Card>

      {/* Recent Alerts */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Recent Alerts</h2>
          <a href="/alerts" className="text-primary text-sm font-medium hover:underline">
            View All
          </a>
        </div>
        <div className="space-y-3">
          {mockAlerts.map((alert) => (
            <div
              key={alert.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-primary transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className={`badge-${alert.type === 'critical' ? 'danger' : alert.type === 'warning' ? 'warning' : 'info'}`}>
                      {alert.type.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500">
                      <Clock className="w-3 h-3 inline mr-1" />
                      {format(alert.time, 'p')}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{alert.title}</h3>
                  <p className="text-sm text-gray-600 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {alert.location} • {alert.distance}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Safety Tips */}
      <Card>
        <h2 className="text-lg font-semibold mb-4">Safety Tips</h2>
        <Alert
          type="info"
          title="Stay Informed"
          message="Keep your phone charged and enable emergency alerts. Follow official channels for updates."
        />
      </Card>
    </div>
  );
};

export default Dashboard;
