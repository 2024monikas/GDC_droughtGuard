# 🚨 AI-Powered Disaster Management System

A responsive, mobile-first web application built with React.js for real-time disaster monitoring, alerts, and emergency response coordination.

## ✨ Features

- **Real-time Dashboard**: Monitor current disaster alerts, risk levels, and quick actions
- **Live Map Integration**: Google Maps with evacuation routes, shelters, and traffic updates
- **Emergency Alerts**: Push notifications via Firebase Cloud Messaging
- **AI Predictions**: Visualize disaster predictions and risk zones
- **Resource Directory**: Find nearby shelters, helplines, and safety instructions
- **Mobile-First Design**: Optimized for emergency access on any device

## 🛠️ Tech Stack

- **Frontend**: React.js 18 with Vite
- **Styling**: Tailwind CSS (Google-style UI)
- **Maps**: Google Maps Platform API
- **Backend**: Firebase (Auth, Realtime Database, Cloud Messaging)
- **Charts**: Recharts
- **Icons**: Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Firebase account
- Google Cloud Platform account with Maps API enabled

### Installation

1. **Clone and install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   - Copy `.env.example` to `.env`
   - Add your Firebase credentials
   - Add your Google Maps API key

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🔧 Configuration

### Firebase Setup

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication, Realtime Database, and Cloud Messaging
3. Copy your config credentials to `.env`
4. Generate VAPID key for web push notifications

### Google Maps Setup

1. Enable Maps JavaScript API and Places API in Google Cloud Console
2. Create an API key with appropriate restrictions
3. Add the key to `.env`

## 📱 Pages

- **/** - Home Dashboard
- **/map** - Live Map with shelters and routes
- **/alerts** - Emergency notifications
- **/predictions** - AI-based risk analysis
- **/resources** - Shelters and helplines

## 🎨 Design Philosophy

- **High Contrast**: Ensures readability in stressful situations
- **Minimal Text**: Clear icons and concise information
- **Fast Loading**: Optimized for slow connections
- **Accessibility**: WCAG compliant for emergency access
- **Google-style UI**: Familiar, clean interface

## 📄 License

MIT License - feel free to use for emergency preparedness initiatives.

## 🆘 Emergency Mode

The app automatically optimizes for:
- Reduced data usage
- Offline capability (service worker)
- Battery-efficient animations
- One-tap emergency actions
