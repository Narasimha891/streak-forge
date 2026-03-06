import { Routes, Route, Navigate } from 'react-router-dom';
import { useUser } from './context/UserContext';
import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import SignUpScreen from './screens/SignUpScreen';
import HomeScreen from './screens/HomeScreen';
import CalendarScreen from './screens/CalendarScreen';
import ProgressScreen from './screens/ProgressScreen';
import ProfileScreen from './screens/ProfileScreen';
import BottomNav from './components/BottomNav';
import './App.css';

function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <div className="app-content">{children}</div>
      <BottomNav />
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { isLoggedIn } = useUser();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <AppLayout>{children}</AppLayout>;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/signup" element={<SignUpScreen />} />
      <Route path="/home" element={<ProtectedRoute><HomeScreen /></ProtectedRoute>} />
      <Route path="/calendar" element={<ProtectedRoute><CalendarScreen /></ProtectedRoute>} />
      <Route path="/progress" element={<ProtectedRoute><ProgressScreen /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ProfileScreen /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
