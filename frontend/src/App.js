import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import Search from './pages/Search';
import './App.css';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/auth" />;
};

const Layout = ({ children }) => (
  <>
    <Navbar />
    <main className="main-content">{children}</main>
  </>
);

function AppRoutes() {
  const { user } = useAuth();
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/auth" element={user ? <Navigate to="/" /> : <Auth />} />
        <Route path="/" element={<PrivateRoute><SocketProvider><Layout><Home /></Layout></SocketProvider></PrivateRoute>} />
        <Route path="/profile/:id" element={<PrivateRoute><SocketProvider><Layout><Profile /></Layout></SocketProvider></PrivateRoute>} />
        <Route path="/search" element={<PrivateRoute><SocketProvider><Layout><Search /></Layout></SocketProvider></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default function App() {
  return <AuthProvider><AppRoutes /></AuthProvider>;
}
