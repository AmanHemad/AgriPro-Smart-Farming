import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [farm, setFarm] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('agripro_token'));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load user profile on startup if token exists
  useEffect(() => {
    const fetchUser = async () => {
      const storedToken = localStorage.getItem('agripro_token');
      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get('/auth/me');
        if (response?.data?.user) {
          setUser(response.data.user);
          setFarm(response.data.farm || null);
        }
      } catch (err) {
        console.warn('Session expired or invalid token:', err.message);
        localStorage.removeItem('agripro_token');
        setUser(null);
        setFarm(null);
        setToken(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  // Login handler
  const login = async (email, password) => {
    setError(null);
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token: receivedToken, user: receivedUser, farm: receivedFarm } = response.data;

      localStorage.setItem('agripro_token', receivedToken);
      setToken(receivedToken);
      setUser(receivedUser);
      setFarm(receivedFarm || null);
      return { success: true };
    } catch (err) {
      const msg = err.message || 'Login failed. Please check your credentials.';
      setError(msg);
      return { success: false, error: msg };
    }
  };

  // Register handler
  const register = async (registrationData) => {
    setError(null);
    try {
      const response = await api.post('/auth/register', registrationData);
      const { token: receivedToken, user: receivedUser, farm: receivedFarm } = response.data;

      localStorage.setItem('agripro_token', receivedToken);
      setToken(receivedToken);
      setUser(receivedUser);
      setFarm(receivedFarm || null);
      return { success: true };
    } catch (err) {
      const msg = err.message || 'Registration failed. Please try again.';
      setError(msg);
      return { success: false, error: msg };
    }
  };

  // Logout handler
  const logout = () => {
    localStorage.removeItem('agripro_token');
    setToken(null);
    setUser(null);
    setFarm(null);
  };

  // Update active farm state
  const updateActiveFarm = (updatedFarm) => {
    setFarm(updatedFarm);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        farm,
        token,
        loading,
        error,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateActiveFarm,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;

