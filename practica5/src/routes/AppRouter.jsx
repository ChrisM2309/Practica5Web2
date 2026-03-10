import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useAuthStore } from "../store/authStore";

import Layout from "../components/layout/Layout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Dashboard from "../pages/dashboard/Dashboard";
import TaskDetails from "../pages/dashboard/TaskDetails";
import ProtectedRoute from "./ProtectedRoute";
import LoadingSpinner from "../components/common/LoadingSpinner";

export default function AppRouter() {
    const { initializeAuth, loading } = useAuthStore();

    // listener de autenticacion  
    useEffect(() => {
        initializeAuth();
    }, [initializeAuth]);

    // si esta cargando 
    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <BrowserRouter>
            <Routes>
                {/* raiz, va para el dashboard */}
                <Route path="/" element={<Navigate to="/dashboard" replace />} />

                {/* rutas publicas */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* rutas protegidas */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Layout />
                        </ProtectedRoute>
                    }
                >
                {/* rutas hijas de Layout */}
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="tasks/:taskId" element={<TaskDetails />} />
                </Route>

                {/* Por defecto, cualquiera no definida */}
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </BrowserRouter>
    );
}