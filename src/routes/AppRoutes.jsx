import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute';
import Dashboard from '../pages/Dashboard';
import Login from '../pages/Login';
import Signup from '../pages/Signup';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<Dashboard />} />
                {/* Add other protected routes here like /tv, /movies etc if implemented */}
                <Route path="/*" element={<Dashboard />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
