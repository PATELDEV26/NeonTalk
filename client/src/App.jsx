import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Pages
import Home from './pages/Home';
import ChatPage from './pages/ChatPage';
// import GroupPage from './pages/GroupPage';
// import ProfilePage from './pages/ProfilePage';

// Dummy component until building real ones to ensure routing works
const DummyPage = ({ title }) => <div className="min-h-screen neon-bg-gradient flex items-center justify-center text-4xl neon-text-blue">{title}</div>;

function AppRoutes() {
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/chat" /> : <Home />} />
      <Route path="/chat" element={user ? <ChatPage /> : <Navigate to="/" />} />
      <Route path="/groups" element={user ? <DummyPage title="Groups" /> : <Navigate to="/" />} />
      <Route path="/profile" element={user ? <DummyPage title="Profile" /> : <Navigate to="/" />} />
    </Routes>
  );
}

function App() {
  return (
    <div className="min-h-screen text-white w-full h-full neon-bg-gradient">
      <Router>
        <AppRoutes />
      </Router>
    </div>
  )
}

export default App;
