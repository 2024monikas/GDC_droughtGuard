import { useState } from 'react';
import Card from '../components/Card';
import { 
  MapPin, 
  Phone, 
  Users, 
  Home as HomeIcon,
  AlertCircle,
  Search,
  Navigation,
  Clock,
  CheckCircle,
  Shield,
  Heart,
  Droplets,
  Zap,
  Wind
} from 'lucide-react';

const Resources = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const emergencyContacts = [
    { id: 1, name: 'Emergency Services', number: '911', type: 'emergency', available: '24/7' },
    { id: 2, name: 'Disaster Helpline', number: '1-800-DISASTER', type: 'emergency', available: '24/7' },
    { id: 3, name: 'Red Cross', number: '1-800-RED-CROSS', type: 'support', available: '24/7' },
    { id: 4, name: 'Poison Control', number: '1-800-222-1222', type: 'medical', available: '24/7' },
    { id: 5, name: 'FEMA', number: '1-800-621-3362', type: 'government', available: 'Mon-Fri 9AM-5PM' },
    { id: 6, name: 'Local Fire Department', number: '(555) 123-4567', type: 'emergency', available: '24/7' },
    { id: 7, name: 'Mental Health Crisis', number: '988', type: 'support', available: '24/7' },
    { id: 8, name: 'Animal Rescue', number: '(555) 987-6543', type: 'support', available: '24/7' }
  ];

  const shelters = [
    {
      id: 1,
      name: 'Central Emergency Shelter',
      address: '123 Main Street, Downtown',
      distance: '1.2 km',
      capacity: 500,
      available: 234,
      facilities: ['Medical', 'Food', 'Pet Friendly', 'WiFi'],
      contact: '(555) 111-2222',
      status: 'open'
    },
    {
      id: 2,
      name: 'North District Community Center',
      address: '456 Oak Avenue, North District',
      distance: '3.5 km',
      capacity: 300,
      available: 156,
      facilities: ['Medical', 'Food', 'Child Care', 'WiFi'],
      contact: '(555) 333-4444',
      status: 'open'
    },
    {
      id: 3,
      name: 'West Valley School Gym',
      address: '789 Valley Road, West Side',
      distance: '5.8 km',
      capacity: 400,
      available: 287,
      facilities: ['Food', 'Showers', 'Pet Friendly'],
      contact: '(555) 555-6666',
      status: 'open'
    },
    {
      id: 4,
      name: 'South Bay Convention Center',
      address: '321 Bay Street, South Bay',
      distance: '8.2 km',
      capacity: 800,
      available: 623,
      facilities: ['Medical', 'Food', 'Child Care', 'Pet Friendly', 'WiFi', 'Showers'],
      contact: '(555) 777-8888',
      status: 'open'
    }
  ];

  const safetyTips = [
    {
      id: 1,
      icon: Shield,
      title: 'Before Disaster',
      tips: [
        'Create an emergency plan with your family',
        'Prepare an emergency kit with 3 days of supplies',
        'Keep important documents in waterproof container',
        'Know your evacuation routes',
        'Sign up for emergency alerts'
      ]
    },
    {
      id: 2,
      icon: AlertCircle,
      title: 'During Disaster',
      tips: [
        'Stay calm and follow evacuation orders',
        'Take your emergency kit and important documents',
        'Help elderly and disabled neighbors if safe',
        'Avoid flooded areas and downed power lines',
        'Keep phone charged for emergency contact'
      ]
    },
    {
      id: 3,
      icon: CheckCircle,
      title: 'After Disaster',
      tips: [
        'Wait for official all-clear before returning',
        'Document damage with photos for insurance',
        'Check for structural damage before entering',
        'Avoid contaminated water and food',
        'Seek medical attention if injured'
      ]
    }
  ];

  const essentialSupplies = [
    { category: 'Water', icon: Droplets, items: ['1 gallon per person per day', 'Water purification tablets', 'Reusable water bottles'] },
    { category: 'Power', icon: Zap, items: ['Flashlights', 'Extra batteries', 'Portable phone chargers', 'Solar chargers'] },
    { category: 'First Aid', icon: Heart, items: ['First aid kit', 'Prescription medications', 'Pain relievers', 'Bandages'] },
    { category: 'Shelter', icon: HomeIcon, items: ['Emergency blankets', 'Tarp', 'Sleeping bags', 'Warm clothing'] }
  ];

  const getContactTypeColor = (type) => {
    const colors = {
      emergency: 'bg-red-100 text-red-700',
      medical: 'bg-blue-100 text-blue-700',
      support: 'bg-green-100 text-green-700',
      government: 'bg-purple-100 text-purple-700'
    };
    return colors[type] || colors.support;
  };

  const filteredShelters = shelters.filter(shelter =>
    shelter.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    shelter.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center">
            <HomeIcon className="w-7 h-7 mr-2" />
            Resources & Safety
          </h1>
          <p className="text-gray-600 text-sm mt-1">Emergency shelters, contacts, and safety information</p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="text-center">
            <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
              <HomeIcon className="w-6 h-6 text-green-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{shelters.length}</p>
            <p className="text-sm text-gray-600">Active Shelters</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{shelters.reduce((sum, s) => sum + s.available, 0)}</p>
            <p className="text-sm text-gray-600">Spaces Available</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
              <Phone className="w-6 h-6 text-red-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">{emergencyContacts.length}</p>
            <p className="text-sm text-gray-600">Emergency Lines</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
              <Shield className="w-6 h-6 text-purple-600" />
            </div>
            <p className="text-2xl font-bold text-gray-900">24/7</p>
            <p className="text-sm text-gray-600">Support Available</p>
          </div>
        </Card>
      </div>

      {/* Emergency Contacts */}
      <Card>
        <h2 className="text-lg font-semibold mb-4">Emergency Contacts</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {emergencyContacts.map((contact) => (
            <div
              key={contact.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-primary hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <Phone className="w-5 h-5 text-primary" />
                <span className={`text-xs px-2 py-1 rounded-full ${getContactTypeColor(contact.type)}`}>
                  {contact.type}
                </span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1 text-sm">{contact.name}</h3>
              <a
                href={`tel:${contact.number}`}
                className="text-primary font-bold text-lg hover:underline block mb-2"
              >
                {contact.number}
              </a>
              <p className="text-xs text-gray-600 flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {contact.available}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Shelter Search */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Emergency Shelters</h2>
          <button className="text-primary text-sm font-medium hover:underline flex items-center">
            <MapPin className="w-4 h-4 mr-1" />
            View on Map
          </button>
        </div>
        
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search shelters by name or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>

        <div className="space-y-3">
          {filteredShelters.map((shelter) => (
            <div
              key={shelter.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-primary hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-bold text-gray-900">{shelter.name}</h3>
                    <span className="badge-success">OPEN</span>
                  </div>
                  <p className="text-sm text-gray-600 flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {shelter.address}
                  </p>
                  <p className="text-sm text-gray-600 flex items-center mt-1">
                    <Navigation className="w-4 h-4 mr-1" />
                    {shelter.distance} away
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-3 p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-600">Total Capacity</p>
                  <p className="text-lg font-bold text-gray-900">{shelter.capacity}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Available Spaces</p>
                  <p className="text-lg font-bold text-green-600">{shelter.available}</p>
                </div>
              </div>

              <div className="mb-3">
                <p className="text-xs text-gray-600 mb-2">Facilities:</p>
                <div className="flex flex-wrap gap-1">
                  {shelter.facilities.map((facility, idx) => (
                    <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                      {facility}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                <a
                  href={`tel:${shelter.contact}`}
                  className="text-primary text-sm font-medium hover:underline flex items-center"
                >
                  <Phone className="w-4 h-4 mr-1" />
                  {shelter.contact}
                </a>
                <button className="btn-primary text-sm py-2 px-4">
                  Get Directions
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Safety Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {safetyTips.map((section) => {
          const Icon = section.icon;
          return (
            <Card key={section.id}>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-gray-900">{section.title}</h3>
              </div>
              <ul className="space-y-2">
                {section.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </Card>
          );
        })}
      </div>

      {/* Essential Supplies Checklist */}
      <Card>
        <h2 className="text-lg font-semibold mb-4">Essential Emergency Supplies</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {essentialSupplies.map((supply, idx) => {
            const Icon = supply.icon;
            return (
              <div key={idx} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="bg-gray-100 p-2 rounded-lg">
                    <Icon className="w-5 h-5 text-gray-700" />
                  </div>
                  <h3 className="font-semibold text-gray-900">{supply.category}</h3>
                </div>
                <ul className="space-y-1">
                  {supply.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="text-sm text-gray-700 flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Download Resources */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="font-bold text-gray-900 mb-1">Download Emergency Preparedness Guide</h3>
            <p className="text-sm text-gray-700">Comprehensive guide with checklists and safety procedures</p>
          </div>
          <button className="btn-primary flex items-center space-x-2">
            <Shield className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>
      </Card>
    </div>
  );
};

export default Resources;
