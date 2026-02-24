import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

import AdminDashboard from './pages/admin/AdminDashboard';

import UserList from './pages/admin/components/UserList';

import ServicesList from './pages/admin/ServicesList';

import ProjectsAdmin from './pages/admin/ProjectsAdmin';

import RequestsAdmin from './pages/admin/RequestsAdmin';

import EmployeeDashboard from './pages/employee/EmployeeDashboard';

import ClientDashboard from './pages/client/ClientDashboard';

import ClientRequests from './pages/client/ClientRequests';

import Messages from './pages/shared/Messages';

import Profile from './pages/shared/Profile';

const RootRedirect = () => {
  return <Navigate to="/login" replace />;
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<RootRedirect />} />
          <Route path="/login" element={<Login />} />

          {/* Admin Routes */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={['admin']}>
                <Layout>
                  <AdminDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route path="/admin/employees" element={<ProtectedRoute allowedRoles={['admin']}><Layout><UserList role={'employee'} /></Layout></ProtectedRoute>} />
          <Route path="/admin/clients" element={<ProtectedRoute allowedRoles={['admin']}><Layout><UserList role={'client'} /></Layout></ProtectedRoute>} />
          <Route path="/admin/services" element={<ProtectedRoute allowedRoles={['admin']}><Layout><ServicesList /></Layout></ProtectedRoute>} />
          <Route path="/admin/projects" element={<ProtectedRoute allowedRoles={['admin']}><Layout><ProjectsAdmin /></Layout></ProtectedRoute>} />
          <Route path="/admin/requests" element={<ProtectedRoute allowedRoles={['admin']}><Layout><RequestsAdmin /></Layout></ProtectedRoute>} />

          {/* Employee Routes */}
          <Route
            path="/employee"
            element={
              <ProtectedRoute allowedRoles={['employee']}>
                <Layout>
                  <EmployeeDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Client Routes */}
          <Route
            path="/client"
            element={
              <ProtectedRoute allowedRoles={['client']}>
                <Layout>
                  <ClientDashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route path="/client/requests" element={<ProtectedRoute allowedRoles={['client']}><Layout><ClientRequests /></Layout></ProtectedRoute>} />

          {/* Shared Routes */}
          <Route
            path="/messages"
            element={
              <ProtectedRoute allowedRoles={['admin', 'employee', 'client']}>
                <Layout>
                  <Messages />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute allowedRoles={['admin', 'employee', 'client']}>
                <Layout>
                  <Profile />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
