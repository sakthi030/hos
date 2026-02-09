import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [revenue, setRevenue] = useState(45280);

    const addPayment = (amount) => {
        setRevenue(prev => prev + amount);
    };

    // Mock login function with validation
    const login = async (username, password, role) => {
        setIsLoading(true);

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock validation (in production, this would call an API)
        if (!username || !password) {
            setIsLoading(false);
            throw new Error('Please enter both username and password');
        }

        if (password.length < 4) {
            setIsLoading(false);
            throw new Error('Invalid credentials');
        }

        // Set user based on role
        if (role === 'doctor') {
            setUser({
                role: 'doctor',
                name: username || 'Dr. Ravi',
                branch: 'Anna Nagar',
                specialty: 'Cardiologist',
                username
            });
        } else {
            setUser({
                role: 'staff',
                name: username || 'Staff Member',
                branch: 'All Branches',
                username
            });
        }

        setIsAuthenticated(true);
        setIsLoading(false);
        return true;
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    // Legacy functions for compatibility
    const loginAsDoctor = () => {
        setUser({
            role: 'doctor',
            name: 'Dr. Ravi',
            branch: 'Anna Nagar',
            specialty: 'Cardiologist'
        });
        setIsAuthenticated(true);
    };

    const loginAsStaff = () => {
        setUser({
            role: 'staff',
            name: 'Central Staff',
            branch: 'All Branches'
        });
        setIsAuthenticated(true);
    };

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated,
            isLoading,
            login,
            logout,
            loginAsDoctor,
            loginAsStaff,
            revenue,
            addPayment
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
