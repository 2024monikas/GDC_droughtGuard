import { useState, useEffect } from 'react';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase';
import Card from '../components/Card';
import Loading from '../components/Loading';
import { 
  Bell, 
  AlertTriangle, 
  Info, 
  CheckCircle, 
  Filter,
  MapPin,
  Clock,
  Volume2
} from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';

const Notifications = () => {
  const [loading, setLoading] = useState(true);
  const [alerts, setAlerts] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // Mock data - replace with real Firebase data
    const mockAlerts = [
      {
        id: 1,
        type: 'critical',
        title: 'Wildfire Alert - Immediate Evacuation',
        message: 'Mandatory evacuation order for Zone A residents. Proceed to nearest shelter immediately.',
        location: 'Northern District, Zone A',
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
        distance: '2.3 km',
        read: false
      },
      {
        id: 2,
        type: 'warning',
        title: 'Flood Warning - Rising Water Levels',
        message: 'Water levels rising in River Valley area. Residents in low-lying areas should prepare to evacuate.',
        location: 'River Valley Area',
        timestamp: new Date(Date.now() - 1000 * 60 * 45),
        distance: '5.8 km',
        read: false
      },
      {
        id: 3,
        type: 'info',
        title: 'Shelter Capacity Update',
        message: 'Central Emergency Shelter has reached 70% capacity. Alternative shelters available.',
        location: 'Central District',
        timestamp: new Date(Date.now() - 1000 * 60 * 90),
        distance: '1.2 km',
        read: true
      },
      {
        id: 4,
        type: 'success',
        title: 'All Clear - Zone B',
        message: 'Threat has passed for Zone B. Residents may return home. Exercise caution.',
        location: 'Zone B',
        timestamp: new Date(Date.now() - 1000 * 60 * 180),
        distance: '4.5 km',
        read: true
      },
      {
        id: 5,
        type: 'warning',
        title: 'Severe Weather Warning',
        message: 'Heavy rainfall and strong winds expected. Secure loose objects and avoid unnecessary travel.',
        location: 'Citywide',
        timestamp: new Date(Date.now() - 1000 * 60 * 240),
        distance: 'N/A',
        read: true
      },
      {
        id: 6,
        type: 'info',
        title: 'Road Closure Notification',
        message: 'Highway 101 closed due to flooding. Use alternate routes. Check map for details.',
        location: 'Highway 101',
        timestamp: new Date(Date.now() - 1000 * 60 * 300),
        distance: '8.2 km',
        read: true
      }
    ];

    setTimeout(() => {
      setAlerts(mockAlerts);
      setLoading(false);
    }, 800);

    // Listen to Firebase for real-time alerts
    const alertsRef = ref(database, 'alerts');
    const unsubscribe = onValue(alertsRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const alertsList = Object.entries(data).map(([key, value]) => ({
          id: key,
          ...value,
          timestamp: new Date(value.timestamp)
        }));
        setAlerts(alertsList);
      }
    });

    return () => unsubscribe();
  }, []);

  const getAlertConfig = (type) => {
    const configs = {
      critical: {
        icon: AlertTriangle,
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        iconColor: 'text-danger',
        iconBg: 'bg-red-100',
        badge: 'badge-danger'
      },
      warning: {
        icon: AlertTriangle,
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-200',
        iconColor: 'text-warning',
        iconBg: 'bg-yellow-100',
        badge: 'badge-warning'
      },
      success: {
        icon: CheckCircle,
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        iconColor: 'text-success',
        iconBg: 'bg-green-100',
        badge: 'badge-success'
      },
      info: {
        icon: Info,
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-200',
        iconColor: 'text-primary',
        iconBg: 'bg-blue-100',
        badge: 'badge-info'
      }
    };
    return configs[type] || configs.info;
  };

  const filteredAlerts = filter === 'all' 
    ? alerts 
    : alerts.filter(alert => alert.type === filter);

  const unreadCount = alerts.filter(a => !a.read).length;

  const markAsRead = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, read: true } : alert
    ));
  };

  const markAllAsRead = () => {
    setAlerts(alerts.map(alert => ({ ...alert, read: true })));
  };

  if (loading) {
    return <Loading message="Loading alerts..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <Bell className="w-7 h-7 mr-2" />
            Notifications
            {unreadCount > 0 && (
              <span className="ml-3 badge-danger">{unreadCount} new</span>
            )}
          </h1>
          <p className="text-gray-600 text-sm mt-1">Real-time emergency notifications and updates</p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="text-primary text-sm font-medium hover:underline"
          >
            Mark all as read
          </button>
        )}
      </div>

      {/* Filter Buttons */}
      <Card>
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          <Filter className="w-5 h-5 text-gray-400 flex-shrink-0" />
          {['all', 'critical', 'warning', 'info', 'success'].map((type) => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                filter === type
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="text-center">
          <div className="text-2xl font-bold text-danger">{alerts.filter(a => a.type === 'critical').length}</div>
          <div className="text-sm text-gray-600 mt-1">Critical</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-warning">{alerts.filter(a => a.type === 'warning').length}</div>
          <div className="text-sm text-gray-600 mt-1">Warnings</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-primary">{alerts.filter(a => a.type === 'info').length}</div>
          <div className="text-sm text-gray-600 mt-1">Info</div>
        </Card>
        <Card className="text-center">
          <div className="text-2xl font-bold text-success">{alerts.filter(a => a.type === 'success').length}</div>
          <div className="text-sm text-gray-600 mt-1">All Clear</div>
        </Card>
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <Card>
            <div className="text-center py-8 text-gray-500">
              <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No alerts for this filter</p>
            </div>
          </Card>
        ) : (
          filteredAlerts.map((alert) => {
            const config = getAlertConfig(alert.type);
            const AlertIcon = config.icon;

            return (
              <Card
                key={alert.id}
                className={`${config.bgColor} ${config.borderColor} border-2 ${
                  !alert.read ? 'ring-2 ring-primary ring-opacity-50' : ''
                }`}
              >
                <div className="flex items-start space-x-4">
                  {/* Icon */}
                  <div className={`${config.iconBg} p-3 rounded-lg flex-shrink-0`}>
                    <AlertIcon className={`w-6 h-6 ${config.iconColor}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center space-x-2 flex-wrap">
                        <span className={config.badge}>{alert.type.toUpperCase()}</span>
                        {!alert.read && (
                          <span className="inline-flex items-center text-xs text-primary font-semibold">
                            <span className="w-2 h-2 bg-primary rounded-full mr-1 animate-pulse"></span>
                            NEW
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {formatDistanceToNow(alert.timestamp, { addSuffix: true })}
                      </span>
                    </div>

                    <h3 className="font-bold text-gray-900 mb-2 text-lg">{alert.title}</h3>
                    <p className="text-gray-700 mb-3">{alert.message}</p>

                    <div className="flex items-center justify-between flex-wrap gap-3 text-sm">
                      <div className="flex items-center space-x-4 text-gray-600">
                        <span className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {alert.location}
                        </span>
                        {alert.distance !== 'N/A' && (
                          <span className="flex items-center">
                            <Navigation className="w-4 h-4 mr-1" />
                            {alert.distance}
                          </span>
                        )}
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {format(alert.timestamp, 'PPp')}
                        </span>
                      </div>

                      <div className="flex space-x-2">
                        {!alert.read && (
                          <button
                            onClick={() => markAsRead(alert.id)}
                            className="text-primary text-sm font-medium hover:underline"
                          >
                            Mark as read
                          </button>
                        )}
                        {alert.type === 'critical' && (
                          <button className="btn-danger text-sm flex items-center space-x-1">
                            <Volume2 className="w-4 h-4" />
                            <span>View Details</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* Enable Notifications CTA */}
      <Card className="bg-blue-50 border-2 border-blue-200">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center space-x-3">
            <Bell className="w-6 h-6 text-primary" />
            <div>
              <h3 className="font-semibold text-gray-900">Stay Updated</h3>
              <p className="text-sm text-gray-700">Enable push notifications for instant emergency alerts</p>
            </div>
          </div>
          <button className="btn-primary">
            Enable Notifications
          </button>
        </div>
      </Card>
    </div>
  );
};

export default Notifications;
