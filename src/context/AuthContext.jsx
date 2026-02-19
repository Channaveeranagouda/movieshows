import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check local storage on initial load
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const signup = async (userData) => {
        // Simulate async operation
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');

                    if (registeredUsers.some(u => u.email === userData.email)) {
                        reject('Email already exists');
                        return;
                    }

                    registeredUsers.push(userData);
                    localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
                    resolve({ success: true, message: 'Signup successful! Please login.' });
                } catch (error) {
                    reject('Signup failed');
                }
            }, 500);
        });
    };

    const login = async (email, password) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                try {
                    const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
                    const user = registeredUsers.find(u => u.email === email && u.password === password);

                    if (user) {
                        // Store user without sensitive data if real backend, but here full user object is fine for demo

                        // Remove password before setting current user in session state/storage
                        const { password, confirmPassword, ...userWithoutPassword } = user;

                        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
                        setCurrentUser(userWithoutPassword);
                        resolve({ success: true, user: userWithoutPassword });
                    } else {
                        reject('Invalid email or password');
                    }
                } catch (error) {
                    reject('Login failed');
                }
            }, 500);
        });
    };

    const logout = () => {
        localStorage.removeItem('currentUser');
        setCurrentUser(null);
    };

    const value = {
        currentUser,
        signup,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
