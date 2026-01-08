import { useEffect } from 'react';
import Card from '../components/Card';
import { MessageSquare } from 'lucide-react';

const Chatbot = () => {
  useEffect(() => {
    // Load Voiceflow chatbot widget
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.onload = function() {
      if (window.voiceflow) {
        window.voiceflow.chat.load({
          verify: { projectID: '68bd604e34792a261add0340' },
          url: 'https://general-runtime.voiceflow.com',
          versionID: 'production',
          voice: {
            url: "https://runtime-api.voiceflow.com"
          }
        });
      }
    };
    script.src = "https://cdn.voiceflow.com/widget-next/bundle.mjs";
    
    const firstScript = document.getElementsByTagName('script')[0];
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    }

    return () => {
      // Cleanup script on unmount
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2 flex items-center">
          <MessageSquare className="w-7 h-7 mr-2" />
          Chat with DroughtAware AI Assistant
        </h1>
        <p className="opacity-90">Get instant answers to your farming questions - Click the chat icon at the bottom right</p>
      </div>

      <Card className="bg-gradient-to-br from-green-50 to-blue-50 border-2 border-green-200">
        <div className="text-center py-12">
          <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <MessageSquare className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">DroughtAware AI Assistant</h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Our intelligent chatbot is powered by advanced AI to answer all your farming and drought-related questions. 
            Click the chat widget at the bottom right corner to start a conversation!
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto mt-8">
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">🌾 Crop Advice</h3>
              <p className="text-sm text-gray-600">Get recommendations on drought-resistant crops</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">💧 Irrigation Tips</h3>
              <p className="text-sm text-gray-600">Learn water-saving irrigation techniques</p>
            </div>
            <div className="bg-white rounded-lg p-4 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">📊 PDSI Information</h3>
              <p className="text-sm text-gray-600">Understand drought severity in your area</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Chatbot;