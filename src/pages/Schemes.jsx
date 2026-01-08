import { useState } from 'react';
import Card from '../components/Card';
import { Gift, ExternalLink, CheckCircle, Filter, MapPin, Map, Wheat } from 'lucide-react';

const Schemes = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedState, setSelectedState] = useState('all');
  const [selectedCrop, setSelectedCrop] = useState('all');

  const regions = ['all', 'north', 'south', 'east', 'west', 'central'];
  const states = ['all', 'Tamil Nadu', 'Karnataka', 'Andhra Pradesh', 'Maharashtra', 'Punjab', 'Gujarat'];
  const crops = ['all', 'Rice', 'Wheat', 'Cotton', 'Sugarcane', 'Millets', 'Pulses', 'All Crops'];

  const schemes = [
    {
      id: 1,
      name: 'PM-KISAN',
      description: 'Direct income support of ₹6000/year to all farmer families',
      eligibility: 'All landholding farmers',
      benefits: ['₹2000 every 4 months', 'Direct bank transfer', 'No documentation hassle'],
      link: 'https://pmkisan.gov.in',
      region: 'all',
      state: 'all',
      crop: 'All Crops'
    },
    {
      id: 2,
      name: 'Pradhan Mantri Fasal Bima Yojana',
      description: 'Crop insurance scheme protecting farmers from crop loss',
      eligibility: 'All farmers growing notified crops',
      benefits: ['Premium subsidy', 'Coverage against natural calamities', 'Quick claim settlement'],
      link: 'https://pmfby.gov.in',
      region: 'all',
      state: 'all',
      crop: 'All Crops'
    },
    {
      id: 3,
      name: 'Kisan Credit Card',
      description: 'Credit facility for agriculture and allied activities',
      eligibility: 'Farmers, tenant farmers, sharecroppers',
      benefits: ['Low interest rates', 'Flexible repayment', 'Insurance coverage'],
      link: 'https://www.india.gov.in',
      region: 'all',
      state: 'all',
      crop: 'All Crops'
    },
    {
      id: 4,
      name: 'Micro Irrigation Fund',
      description: 'Support for drip and sprinkler irrigation systems',
      eligibility: 'Small and marginal farmers',
      benefits: ['Subsidy up to 90%', 'Water conservation', 'Increased crop yield'],
      link: 'https://pmksy.gov.in',
      region: 'south',
      state: 'Tamil Nadu',
      crop: 'All Crops'
    },
    {
      id: 5,
      name: 'Soil Health Card Scheme',
      description: 'Free soil testing and nutrient recommendations',
      eligibility: 'All farmers',
      benefits: ['Free soil testing', 'Customized fertilizer advice', 'Reduce input costs'],
      link: 'https://soilhealth.dac.gov.in',
      region: 'all',
      state: 'all',
      crop: 'All Crops'
    },
    {
      id: 6,
      name: 'National Mission on Sustainable Agriculture',
      description: 'Promote climate-resilient farming practices',
      eligibility: 'Farmers in vulnerable areas',
      benefits: ['Training programs', 'Subsidized equipment', 'Technical support'],
      link: 'https://nmsa.dac.gov.in',
      region: 'all',
      state: 'all',
      crop: 'All Crops'
    },
    {
      id: 7,
      name: 'Rice Subsidy Scheme',
      description: 'Special subsidy for rice farmers in Tamil Nadu',
      eligibility: 'Rice farmers in Tamil Nadu',
      benefits: ['Input subsidy', 'Minimum support price', 'Storage facilities'],
      link: 'https://www.tn.gov.in',
      region: 'south',
      state: 'Tamil Nadu',
      crop: 'Rice'
    },
    {
      id: 8,
      name: 'Cotton Development Scheme',
      description: 'Support for cotton farmers with improved seeds',
      eligibility: 'Cotton growers in Maharashtra and Gujarat',
      benefits: ['Subsidized seeds', 'Technical training', 'Market linkage'],
      link: 'https://cotcorp.org.in',
      region: 'west',
      state: 'Maharashtra',
      crop: 'Cotton'
    },
    {
      id: 9,
      name: 'Wheat Procurement Program',
      description: 'Guaranteed procurement at MSP for wheat farmers',
      eligibility: 'Wheat farmers in Punjab and Haryana',
      benefits: ['Minimum support price', 'Direct procurement', 'Payment guarantee'],
      link: 'https://fci.gov.in',
      region: 'north',
      state: 'Punjab',
      crop: 'Wheat'
    }
  ];

  // Filter schemes based on selected filters
  const filteredSchemes = schemes.filter(scheme => {
    const regionMatch = selectedRegion === 'all' || scheme.region === 'all' || scheme.region === selectedRegion;
    const stateMatch = selectedState === 'all' || scheme.state === 'all' || scheme.state === selectedState;
    const cropMatch = selectedCrop === 'all' || scheme.crop === 'All Crops' || scheme.crop === selectedCrop;
    
    return regionMatch && stateMatch && cropMatch;
  });

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2 flex items-center">
          <Gift className="w-7 h-7 mr-2" />
          Government Schemes
        </h1>
        <p className="opacity-90">Access financial support and benefits for farmers</p>
      </div>

      {/* Filters Section */}
      <Card>
        <div className="flex items-center space-x-2 mb-4">
          <Filter className="w-5 h-5 text-gray-600" />
          <h3 className="font-semibold text-gray-900">Filter Schemes</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Region Filter */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
              <MapPin className="w-4 h-4" />
              <span>Region</span>
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
            >
              {regions.map(region => (
                <option key={region} value={region}>
                  {region.charAt(0).toUpperCase() + region.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* State Filter */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
              <Map className="w-4 h-4" />
              <span>State</span>
            </label>
            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
            >
              {states.map(state => (
                <option key={state} value={state}>
                  {state.charAt(0).toUpperCase() + state.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Crop Type Filter */}
          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-2">
              <Wheat className="w-4 h-4" />
              <span>Type of Crop</span>
            </label>
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white"
            >
              {crops.map(crop => (
                <option key={crop} value={crop}>
                  {crop}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Clear Filters Button */}
        <div className="mt-4 flex justify-between items-center">
          <p className="text-sm text-gray-600">
            Showing <span className="font-semibold text-purple-600">{filteredSchemes.length}</span> scheme(s)
          </p>
          {(selectedRegion !== 'all' || selectedState !== 'all' || selectedCrop !== 'all') && (
            <button
              onClick={() => {
                setSelectedRegion('all');
                setSelectedState('all');
                setSelectedCrop('all');
              }}
              className="text-sm text-purple-600 font-medium hover:underline"
            >
              Clear All Filters
            </button>
          )}
        </div>
      </Card>

      {/* Schemes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredSchemes.length === 0 ? (
          <Card className="col-span-2">
            <div className="text-center py-12">
              <Gift className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Schemes Found</h3>
              <p className="text-gray-600">Try adjusting your filters to see more schemes</p>
            </div>
          </Card>
        ) : (
          filteredSchemes.map((scheme) => (
          <Card key={scheme.id} className="hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold text-gray-900">{scheme.name}</h3>
              <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full">Active</span>
            </div>
            <p className="text-gray-700 text-sm mb-4">{scheme.description}</p>
            
            <div className="mb-4">
              <p className="text-sm font-semibold text-gray-900 mb-2">Eligibility:</p>
              <p className="text-sm text-gray-600">{scheme.eligibility}</p>
            </div>

            <div className="mb-4">
              <p className="text-sm font-semibold text-gray-900 mb-2">Key Benefits:</p>
              <ul className="space-y-1">
                {scheme.benefits.map((benefit, idx) => (
                  <li key={idx} className="text-sm text-gray-600 flex items-start">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex space-x-2">
              <button className="flex-1 bg-green-600 text-white py-2 rounded-lg font-medium hover:bg-green-700 transition-colors">
                Apply Now
              </button>
              <a
                href={scheme.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default Schemes;
