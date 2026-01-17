import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import FarmerPending from './pages/FarmerPending';
import FarmerDashboard from './pages/FarmerDashboard';
import FarmerProfile from './pages/FarmerProfile';
import FarmerProducts from './pages/FarmerProducts';
import FarmerOrders from './pages/FarmerOrders';
import ConsumerDashboard from './pages/ConsumerDashboard';
import ConsumerProfile from './pages/ConsumerProfile';
import ConsumerCart from './pages/ConsumerCart';
import ConsumerOrders from './pages/ConsumerOrders';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminFarmers from './pages/AdminFarmers';
import AdminProducts from './pages/AdminProducts';
import AdminOrders from './pages/AdminOrders';
import AdminReports from './pages/AdminReports';
import ReportIssue from './pages/ReportIssue';
import Chat from './pages/Chat';
import ProtectedRoute from './components/ProtectedRoute';
import { getCurrentUser } from './utils/storage';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Farmer Routes */}
        <Route 
          path="/farmer/pending" 
          element={
            <ProtectedRoute allowedRoles={['farmer']}>
              <FarmerPending />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/farmer/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['farmer']}>
              <FarmerDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/farmer/profile" 
          element={
            <ProtectedRoute allowedRoles={['farmer']}>
              <FarmerProfile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/farmer/products" 
          element={
            <ProtectedRoute allowedRoles={['farmer']}>
              <FarmerProducts />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/farmer/orders" 
          element={
            <ProtectedRoute allowedRoles={['farmer']}>
              <FarmerOrders />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/farmer/report-issue" 
          element={
            <ProtectedRoute allowedRoles={['farmer']}>
              <ReportIssue />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/farmer/chat/:consumerId/:orderId" 
          element={
            <ProtectedRoute allowedRoles={['farmer']}>
              <ChatWrapper role="farmer" />
            </ProtectedRoute>
          } 
        />
        
        {/* Consumer Routes */}
        <Route 
          path="/consumer/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <ConsumerDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/consumer/profile" 
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <ConsumerProfile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/consumer/cart" 
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <ConsumerCart />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/consumer/orders" 
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <ConsumerOrders />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/consumer/report-issue" 
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <ReportIssue />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/consumer/chat/:farmerId" 
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <ChatWrapper role="consumer" />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/consumer/chat/:farmerId/:orderId" 
          element={
            <ProtectedRoute allowedRoles={['consumer']}>
              <ChatWrapper role="consumer" />
            </ProtectedRoute>
          } 
        />
        
        {/* Admin Routes */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/users" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminUsers />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/farmers" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminFarmers />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/products" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminProducts />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/orders" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminOrders />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/reports" 
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminReports />
            </ProtectedRoute>
          } 
        />
        
        {/* Default Route */}
        <Route 
          path="/" 
          element={
            <NavigateToDashboard />
          } 
        />
      </Routes>
    </Router>
  );
}

function NavigateToDashboard() {
  const user = getCurrentUser();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  
  if (user.role === 'admin') {
    return <Navigate to="/admin/dashboard" replace />;
  } else if (user.role === 'farmer') {
    if (!user.approved) {
      return <Navigate to="/farmer/pending" replace />;
    }
    return <Navigate to="/farmer/dashboard" replace />;
  } else if (user.role === 'consumer') {
    return <Navigate to="/consumer/dashboard" replace />;
  }
  
  return <Navigate to="/login" replace />;
}

function ChatWrapper({ role }) {
  const user = getCurrentUser();
  const params = useParams();
  
  if (role === 'farmer') {
    const consumerId = params.consumerId;
    const orderId = params.orderId;
    return <Chat farmerId={user.id} consumerId={consumerId} orderId={orderId} />;
  } else {
    const farmerId = params.farmerId;
    const orderId = params.orderId || null;
    return <Chat farmerId={farmerId} consumerId={user.id} orderId={orderId} />;
  }
}

export default App;
