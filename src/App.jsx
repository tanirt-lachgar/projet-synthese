import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import HomePage from "./pages/HomePage.jsx";
import ListingsPage from "./pages/ListingsPage.jsx";
import RoommatesPage from "./pages/RoommatesPage.jsx";
import AnnouncementDetailPage from "./pages/AnnouncementDetailPage.jsx";
import ChatPage from "./pages/ChatPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import AdminDashboardPage from "./pages/AdminDashboardPage.jsx";
import StudentDashboardPage from "./pages/StudentDashboardPage.jsx";
import AddColocationPage from "./pages/AddColocationPage.jsx";
import StudentMessagesPage from "./pages/StudentMessagesPage.jsx";
import OwnerDashboardPage from "./pages/OwnerDashboardPage.jsx";
import AddHousingPage from "./pages/AddHousingPage.jsx";
import OwnerMessagesPage from "./pages/OwnerMessagesPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

import { AuthProvider } from "./auth/AuthContext.jsx";
import ProtectedRoute from "./auth/ProtectedRoute.jsx";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="annonces" element={<ListingsPage />} />
            <Route path="colocation" element={<RoommatesPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="connexion" element={<LoginPage />} />
            <Route path="inscription" element={<RegisterPage />} />
            
            {/* Any logged in user */}
            <Route path="annonce/:id" element={<ProtectedRoute><AnnouncementDetailPage /></ProtectedRoute>} />
            <Route path="chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
            
            {/* Admin only */}
            <Route path="admin" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboardPage /></ProtectedRoute>} />
            
            {/* Student only */}
            <Route path="student/dashboard" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboardPage /></ProtectedRoute>} />
            <Route path="student/ajouter-colocation" element={<ProtectedRoute allowedRoles={['student']}><AddColocationPage /></ProtectedRoute>} />
            <Route path="student/messages" element={<ProtectedRoute allowedRoles={['student']}><StudentMessagesPage /></ProtectedRoute>} />
            
            {/* Proprietor only */}
            <Route path="proprietaire/dashboard" element={<ProtectedRoute allowedRoles={['proprietor']}><OwnerDashboardPage /></ProtectedRoute>} />
            <Route path="proprietaire/ajouter-logement" element={<ProtectedRoute allowedRoles={['proprietor']}><AddHousingPage /></ProtectedRoute>} />
            <Route path="proprietaire/messages" element={<ProtectedRoute allowedRoles={['proprietor']}><OwnerMessagesPage /></ProtectedRoute>} />
            
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
