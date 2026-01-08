import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './pages/Login';
import Signup from './pages/Signup';
import FarmerDashboard from './pages/FarmerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AboutUs from './pages/AboutUs';
import Chatbot from './pages/Chatbot';
import Schemes from './pages/Schemes';
import PDSIValue from './pages/PDSIValue';
import Notifications from './pages/Notifications';
import Predictions from './pages/Predictions';
import { useEffect } from 'react';
import { requestNotificationPermission, onMessageListener } from './firebase';

function App() {
  useEffect(() => {
    // Request notification permission on mount (only if Firebase is configured)
    try {
      requestNotificationPermission();

      // Listen for foreground messages
      onMessageListener().then((payload) => {
        if (payload) {
          console.log('Received foreground message:', payload);
          // Show notification using browser API
          if (Notification.permission === 'granted') {
            new Notification(payload.notification.title, {
              body: payload.notification.body,
              icon: '/icon.svg'
            });
          }
        }
      }).catch(err => console.log('Firebase messaging not configured:', err));
    } catch (error) {
      console.log('Firebase not fully configured. App will work without real-time features.');
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Protected Routes with Layout */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/farmer-dashboard" element={<Layout><FarmerDashboard /></Layout>} />
        <Route path="/admin-dashboard" element={<Layout><AdminDashboard /></Layout>} />
        <Route path="/about" element={<Layout><AboutUs /></Layout>} />
        <Route path="/chatbot" element={<Layout><Chatbot /></Layout>} />
        <Route path="/schemes" element={<Layout><Schemes /></Layout>} />
        <Route path="/pdsi" element={<Layout><PDSIValue /></Layout>} />
        <Route path="/notifications" element={<Layout><Notifications /></Layout>} />
        <Route path="/predictions" element={<Layout><Predictions /></Layout>} />
      </Routes>
    </Router>
  );
}

export default App;
