import { useState } from 'react';
import Card from '../components/Card';
import { Droplets, MapPin, TrendingDown, TrendingUp, AlertTriangle, Send, Calendar, DollarSign, Wheat } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { database } from '../firebase';
import { ref, push, set } from 'firebase/database';

const PDSIValue = () => {
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  
  // Form state
  const [formData, setFormData] = useState({
    month: '',
    region: '',
    costEstimation: '',
    fertilizers: '',
    crop: ''
  });
  const [submittedData, setSubmittedData] = useState(null);

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const regions = ['North', 'South', 'East', 'West', 'Central'];
  const fertilizerTypes = ['Urea', 'DAP', 'NPK', 'Organic Compost', 'Vermicompost', 'Potash'];
  const cropTypes = ['Rice', 'Wheat', 'Cotton', 'Sugarcane', 'Millets', 'Pulses', 'Maize', 'Groundnut'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      // Save to Firebase Realtime Database
      const farmerDataRef = ref(database, 'farmerData');
      const newDataRef = push(farmerDataRef);
      
      const dataToSave = {
        ...formData,
        timestamp: new Date().toISOString(),
        district: selectedDistrict,
        submittedAt: Date.now()
      };
      
      await set(newDataRef, dataToSave);
      
      setSubmittedData(dataToSave);
      alert('Farm data submitted and saved to Firebase successfully!');
      
      // Reset form
      setFormData({
        month: '',
        region: '',
        costEstimation: '',
        fertilizers: '',
        crop: ''
      });
    } catch (error) {
      console.error('Error saving to Firebase:', error);
      alert('Error saving data: ' + error.message);
    }
  };

  const districtData = {
    madurai: { pdsi: -2.8, status: 'Severe Drought', color: 'red' },
    salem: { pdsi: -1.5, status: 'Moderate Drought', color: 'yellow' },
    coimbatore: { pdsi: -0.8, status: 'Mild Drought', color: 'orange' },
    chennai: { pdsi: 0.5, status: 'Normal', color: 'green' }
  };

  const historicalData = [
    { month: 'Jan', pdsi: -0.5 },
    { month: 'Feb', pdsi: -0.8 },
    { month: 'Mar', pdsi: -1.2 },
    { month: 'Apr', pdsi: -1.8 },
    { month: 'May', pdsi: -2.3 },
    { month: 'Jun', pdsi: -2.8 },
    { month: 'Jul', pdsi: -2.5 }
  ];

  const getPDSICategory = (pdsi) => {
    if (pdsi >= 4.0) return { label: 'Extremely Wet', color: 'blue' };
    if (pdsi >= 3.0) return { label: 'Very Wet', color: 'blue' };
    if (pdsi >= 2.0) return { label: 'Moderately Wet', color: 'blue' };
    if (pdsi >= 1.0) return { label: 'Slightly Wet', color: 'green' };
    if (pdsi >= -1.0) return { label: 'Normal', color: 'green' };
    if (pdsi >= -2.0) return { label: 'Mild Drought', color: 'orange' };
    if (pdsi >= -3.0) return { label: 'Moderate Drought', color: 'yellow' };
    if (pdsi >= -4.0) return { label: 'Severe Drought', color: 'red' };
    return { label: 'Extreme Drought', color: 'red' };
  };

  const currentData = selectedDistrict === 'all' ? null : districtData[selectedDistrict];
  const category = currentData ? getPDSICategory(currentData.pdsi) : null;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2 flex items-center">
          <Droplets className="w-7 h-7 mr-2" />
          PDSI Values & Drought Monitoring
        </h1>
        <p className="opacity-90">Palmer Drought Severity Index - Real-time tracking</p>
      </div>

      {/* District Selector */}
      <Card>
        <h3 className="font-semibold mb-3">Select District:</h3>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          <button
            onClick={() => setSelectedDistrict('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedDistrict === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All Districts
          </button>
          {Object.keys(districtData).map((district) => (
            <button
              key={district}
              onClick={() => setSelectedDistrict(district)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors capitalize ${
                selectedDistrict === district
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {district}
            </button>
          ))}
        </div>
      </Card>

      {/* Current PDSI Display */}
      {selectedDistrict === 'all' ? (
        // Show all districts
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(districtData).map(([district, data]) => (
            <Card key={district} className="hover:shadow-lg transition-shadow">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-3">
                  <MapPin className="w-5 h-5 text-gray-600" />
                  <h3 className="font-semibold text-gray-900 capitalize">{district}</h3>
                </div>
                <p className="text-4xl font-bold text-gray-900 mb-3">{data.pdsi}</p>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                  data.color === 'red' ? 'bg-red-100 text-red-700' :
                  data.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
                  data.color === 'orange' ? 'bg-orange-100 text-orange-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {data.status}
                </span>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        // Show single district
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className={`${
            currentData.color === 'red' ? 'bg-red-50 border-2 border-red-200' :
            currentData.color === 'yellow' ? 'bg-yellow-50 border-2 border-yellow-200' :
            currentData.color === 'orange' ? 'bg-orange-50 border-2 border-orange-200' :
            'bg-green-50 border-2 border-green-200'
          }`}>
            <div className="text-center">
              <p className="text-gray-600 mb-2">Current PDSI Value</p>
              <p className="text-6xl font-bold text-gray-900 mb-4">{currentData.pdsi}</p>
              <span className={`inline-block px-4 py-2 rounded-full text-lg font-semibold ${
                currentData.color === 'red' ? 'bg-red-100 text-red-700' :
                currentData.color === 'yellow' ? 'bg-yellow-100 text-yellow-700' :
                currentData.color === 'orange' ? 'bg-orange-100 text-orange-700' :
                'bg-green-100 text-green-700'
              }`}>
                {currentData.status}
              </span>
              <div className="mt-6 flex items-center justify-center space-x-2">
                <MapPin className="w-5 h-5 text-gray-600" />
                <span className="text-gray-700 capitalize">{selectedDistrict} District</span>
              </div>
            </div>
          </Card>

          <Card>
            <h3 className="font-semibold mb-4">PDSI Scale Reference</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 bg-blue-50 rounded">
                <span className="text-sm">≥ 4.0</span>
                <span className="text-sm font-medium">Extremely Wet</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-green-50 rounded">
                <span className="text-sm">1.0 to 3.9</span>
                <span className="text-sm font-medium">Wet Conditions</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                <span className="text-sm">-0.9 to 0.9</span>
                <span className="text-sm font-medium">Normal</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-orange-50 rounded">
                <span className="text-sm">-1.0 to -1.9</span>
                <span className="text-sm font-medium">Mild Drought</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-yellow-50 rounded">
                <span className="text-sm">-2.0 to -2.9</span>
                <span className="text-sm font-medium">Moderate Drought</span>
              </div>
              <div className="flex items-center justify-between p-2 bg-red-50 rounded">
                <span className="text-sm">≤ -3.0</span>
                <span className="text-sm font-medium">Severe/Extreme Drought</span>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Drought Map */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold">India Drought Monitor Map</h3>
            <p className="text-sm text-gray-600 mt-1">Real-time drought intensity across Indian districts</p>
          </div>
          <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
            Released: Jan 8, 2026
          </span>
        </div>
        <div className="w-full h-[600px] rounded-lg overflow-hidden border-2 border-gray-200">
          <iframe
            src="https://indiadroughtmonitor.in/#/"
            width="100%"
            height="100%"
            style={{ border: 'none' }}
            title="India Drought Monitor"
            loading="lazy"
          />
        </div>
        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-gray-700">
              <p className="font-medium mb-1">About the Map:</p>
              <p>This map shows real-time drought conditions across India using various drought indices including PDSI, soil moisture, and rainfall data. Different colors represent different drought severity levels.</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Farmer Input Form */}
      <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200">
        <h3 className="text-xl font-bold mb-4 flex items-center text-gray-900">
          <Wheat className="w-6 h-6 mr-2 text-green-600" />
          Farmer Data Input Form
        </h3>
        <p className="text-sm text-gray-600 mb-6">Please provide your farming details for better PDSI analysis and recommendations</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Month */}
            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <Calendar className="w-4 h-4" />
                <span>Month</span>
              </label>
              <select
                name="month"
                value={formData.month}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="">Select Month</option>
                {months.map(month => (
                  <option key={month} value={month}>{month}</option>
                ))}
              </select>
            </div>

            {/* Region */}
            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <MapPin className="w-4 h-4" />
                <span>Region</span>
              </label>
              <select
                name="region"
                value={formData.region}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="">Select Region</option>
                {regions.map(region => (
                  <option key={region} value={region}>{region}</option>
                ))}
              </select>
            </div>

            {/* Crop */}
            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <Wheat className="w-4 h-4" />
                <span>Type of Crop</span>
              </label>
              <select
                name="crop"
                value={formData.crop}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="">Select Crop</option>
                {cropTypes.map(crop => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
            </div>

            {/* Cost Estimation */}
            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <DollarSign className="w-4 h-4" />
                <span>Cost Estimation (₹)</span>
              </label>
              <input
                type="number"
                name="costEstimation"
                value={formData.costEstimation}
                onChange={handleInputChange}
                required
                placeholder="Enter estimated cost"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Fertilizers */}
            <div className="md:col-span-2">
              <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
                <Droplets className="w-4 h-4" />
                <span>Fertilizers</span>
              </label>
              <select
                name="fertilizers"
                value={formData.fertilizers}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              >
                <option value="">Select Fertilizer Type</option>
                {fertilizerTypes.map(fertilizer => (
                  <option key={fertilizer} value={fertilizer}>{fertilizer}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Send className="w-5 h-5" />
              <span>Submit Data</span>
            </button>
          </div>
        </form>

        {/* Display Submitted Data */}
        {submittedData && (
          <div className="mt-6 p-4 bg-white rounded-lg border-2 border-green-300">
            <h4 className="font-semibold text-green-800 mb-3">Submitted Data:</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div><span className="font-medium">Month:</span> {submittedData.month}</div>
              <div><span className="font-medium">Region:</span> {submittedData.region}</div>
              <div><span className="font-medium">Crop:</span> {submittedData.crop}</div>
              <div><span className="font-medium">Cost:</span> ₹{submittedData.costEstimation}</div>
              <div className="col-span-2"><span className="font-medium">Fertilizers:</span> {submittedData.fertilizers}</div>
            </div>
          </div>
        )}
      </Card>

      {/* Recommendations */}
      <Card className="bg-yellow-50 border-2 border-yellow-200">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-bold text-gray-900 mb-2">Recommendations for Current Conditions</h3>
            <ul className="space-y-1 text-sm text-gray-700">
              <li>• Implement water conservation techniques</li>
              <li>• Consider drought-resistant crop varieties</li>
              <li>• Monitor soil moisture levels regularly</li>
              <li>• Apply for drought relief schemes if eligible</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PDSIValue;
