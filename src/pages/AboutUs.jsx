import Card from '../components/Card';
import { 
  Droplets, 
  Target, 
  Users, 
  TrendingUp, 
  Heart, 
  Eye,
  Briefcase,
  Zap,
  Shield,
  MessageSquare,
  Award,
  CheckCircle,
  Star,
  Globe
} from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-8 text-white">
        <h1 className="text-4xl font-bold mb-4">About DroughtAware</h1>
        <p className="text-xl opacity-90">Empowering Farmers Through AI-Driven Drought Management</p>
      </div>

      {/* Mission */}
      <Card>
        <div className="flex items-start space-x-4">
          <div className="bg-green-100 p-4 rounded-xl flex-shrink-0">
            <Target className="w-8 h-8 text-green-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              To empower farmers with cutting-edge AI technology and real-time insights to combat drought challenges, 
              optimize water usage, and ensure sustainable agricultural practices for a climate-resilient future.
            </p>
          </div>
        </div>
      </Card>

      {/* Vision */}
      <Card>
        <div className="flex items-start space-x-4">
          <div className="bg-blue-100 p-4 rounded-xl flex-shrink-0">
            <Eye className="w-8 h-8 text-blue-600" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              To become India's leading drought management platform, transforming farming communities through 
              intelligent water resource management, predictive analytics, and accessible technology that bridges 
              the gap between traditional farming wisdom and modern innovation.
            </p>
          </div>
        </div>
      </Card>

      {/* What We Do / Our Work */}
      <Card className="bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-purple-100 p-3 rounded-xl">
            <Briefcase className="w-7 h-7 text-purple-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Our Work</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Real-Time Monitoring</h3>
              <p className="text-sm text-gray-600">
                Continuous tracking of PDSI values, soil moisture, and weather patterns across multiple districts
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">AI-Powered Insights</h3>
              <p className="text-sm text-gray-600">
                Machine learning algorithms provide personalized crop recommendations and irrigation schedules
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Government Integration</h3>
              <p className="text-sm text-gray-600">
                Seamless access to agricultural schemes, subsidies, and support programs
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Community Building</h3>
              <p className="text-sm text-gray-600">
                Creating a network of farmers sharing knowledge and best practices for drought resilience
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Features */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Droplets className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Drought Monitoring</h3>
              <p className="text-gray-600 text-sm">
                Real-time PDSI tracking and water availability forecasting
              </p>
            </div>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">AI Predictions</h3>
              <p className="text-gray-600 text-sm">
                ML-powered weather forecasts and crop yield predictions
              </p>
            </div>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Smart Chatbot</h3>
              <p className="text-gray-600 text-sm">
                24/7 AI assistant for instant farming advice and support
              </p>
            </div>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Scheme Access</h3>
              <p className="text-gray-600 text-sm">
                Easy access to government schemes and financial support
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Impact */}
      <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-green-100 p-3 rounded-xl">
            <Globe className="w-7 h-7 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Our Impact</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="text-4xl font-bold text-green-600 mb-2">1,247+</p>
              <p className="text-gray-700 font-medium">Farmers Empowered</p>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="text-4xl font-bold text-blue-600 mb-2">23</p>
              <p className="text-gray-700 font-medium">Districts Covered</p>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="text-4xl font-bold text-purple-600 mb-2">87%</p>
              <p className="text-gray-700 font-medium">Prediction Accuracy</p>
            </div>
          </div>
          <div className="text-center">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <p className="text-4xl font-bold text-orange-600 mb-2">30%</p>
              <p className="text-gray-700 font-medium">Water Saved</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Achievements */}
      <Card>
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-yellow-100 p-3 rounded-xl">
            <Award className="w-7 h-7 text-yellow-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Our Achievements</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start space-x-4 p-4 bg-yellow-50 rounded-lg">
            <Star className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Best AgriTech Innovation 2025</h3>
              <p className="text-sm text-gray-600">
                Recognized by National Agriculture Board for innovative drought management solutions
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
            <Star className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">₹50 Cr Water Conservation</h3>
              <p className="text-sm text-gray-600">
                Helped farmers save over ₹50 crores through optimized irrigation practices
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
            <Star className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Partnership with Tamil Nadu Govt</h3>
              <p className="text-sm text-gray-600">
                Official drought monitoring partner for 23 districts in Tamil Nadu
              </p>
            </div>
          </div>
          <div className="flex items-start space-x-4 p-4 bg-purple-50 rounded-lg">
            <Star className="w-6 h-6 text-purple-600 mt-1 flex-shrink-0" />
            <div>
              <h3 className="font-bold text-gray-900 mb-1">AI Excellence Award</h3>
              <p className="text-sm text-gray-600">
                Awarded for implementing machine learning in sustainable agriculture
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-green-500 to-blue-500 text-white">
        <div className="text-center py-6">
          <h3 className="text-2xl font-bold mb-3">Join the DroughtAware Community</h3>
          <p className="text-lg opacity-90 mb-6">
            Be part of India's largest network of climate-resilient farmers
          </p>
          <button className="bg-white text-green-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
            Get Started Today
          </button>
        </div>
      </Card>
    </div>
  );
};

export default AboutUs;
