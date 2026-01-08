import { useState } from 'react';
import Card from '../components/Card';
import StatCard from '../components/StatCard';
import { 
  Users,
  Droplets,
  AlertTriangle,
  TrendingUp,
  MapPin,
  Bell,
  Settings,
  BarChart3,
  FileText
} from 'lucide-react';

const AdminDashboard = () => {
  const [stats] = useState({
    totalFarmers: 1247,
    activeAlerts: 8,
    avgPDSI: -2.1,
    areasCovered: 23
  });

  const recentAlerts = [
    { id: 1, district: 'Madurai', severity: 'high', type: 'Drought', farmers: 234 },
    { id: 2, district: 'Salem', severity: 'medium', type: 'Water Shortage', farmers: 156 },
    { id: 3, district: 'Coimbatore', severity: 'low', type: 'Heat Wave', farmers: 89 }
  ];

  const farmersList = [
    { id: 1, name: 'Rajesh Kumar', location: 'Madurai', land: '5 acres', pdsi: -2.8, status: 'critical' },
    { id: 2, name: 'Murugan S', location: 'Salem', land: '3 acres', pdsi: -1.5, status: 'moderate' },
    { id: 3, name: 'Karthik R', location: 'Coimbatore', land: '7 acres', pdsi: -0.8, status: 'normal' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-6 text-white">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="opacity-90">Monitor and manage drought conditions across regions</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Total Farmers"
          value={stats.totalFarmers.toLocaleString()}
          color="primary"
        />
        <StatCard
          icon={AlertTriangle}
          label="Active Alerts"
          value={stats.activeAlerts}
          color="danger"
        />
        <StatCard
          icon={Droplets}
          label="Avg PDSI Value"
          value={stats.avgPDSI}
          color="warning"
        />
        <StatCard
          icon={MapPin}
          label="Areas Covered"
          value={stats.areasCovered}
          color="success"
        />
      </div>

      {/* Active Alerts */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2 text-red-600" />
            Active Drought Alerts
          </h2>
          <button className="text-blue-600 text-sm font-medium hover:underline">
            View All
          </button>
        </div>
        <div className="space-y-3">
          {recentAlerts.map((alert) => (
            <div
              key={alert.id}
              className={`border-l-4 p-4 rounded ${
                alert.severity === 'high'
                  ? 'bg-red-50 border-red-500'
                  : alert.severity === 'medium'
                  ? 'bg-yellow-50 border-yellow-500'
                  : 'bg-blue-50 border-blue-500'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{alert.type} - {alert.district}</h3>
                  <p className="text-sm text-gray-600">{alert.farmers} farmers affected</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  alert.severity === 'high'
                    ? 'bg-red-100 text-red-700'
                    : alert.severity === 'medium'
                    ? 'bg-yellow-100 text-yellow-700'
                    : 'bg-blue-100 text-blue-700'
                }`}>
                  {alert.severity.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Farmers List */}
      <Card>
        <h2 className="text-lg font-semibold mb-4">Registered Farmers</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Name</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Location</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Land Area</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">PDSI Value</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Status</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {farmersList.map((farmer) => (
                <tr key={farmer.id} className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{farmer.name}</td>
                  <td className="py-3 px-4 text-gray-700">{farmer.location}</td>
                  <td className="py-3 px-4 text-gray-700">{farmer.land}</td>
                  <td className="py-3 px-4 font-semibold">{farmer.pdsi}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      farmer.status === 'critical'
                        ? 'bg-red-100 text-red-700'
                        : farmer.status === 'moderate'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {farmer.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-blue-600 text-sm font-medium hover:underline">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <button className="bg-white border border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:shadow-md transition-all">
          <Bell className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <p className="text-sm font-medium">Send Alert</p>
        </button>
        <button className="bg-white border border-gray-200 rounded-lg p-4 hover:border-green-500 hover:shadow-md transition-all">
          <BarChart3 className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-sm font-medium">View Analytics</p>
        </button>
        <button className="bg-white border border-gray-200 rounded-lg p-4 hover:border-purple-500 hover:shadow-md transition-all">
          <FileText className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-sm font-medium">Generate Report</p>
        </button>
        <button className="bg-white border border-gray-200 rounded-lg p-4 hover:border-gray-500 hover:shadow-md transition-all">
          <Settings className="w-8 h-8 text-gray-600 mx-auto mb-2" />
          <p className="text-sm font-medium">Settings</p>
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
