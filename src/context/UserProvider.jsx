import React, { useState, useEffect } from 'react';
import { apiService } from '../services/apiService';
import { UserContext } from './user-auth';

/**
 * Global User Provider Component. 
 * Separated into its own file to maintain Vite Fast Refresh compatibility.
 */
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const profile = await apiService.fetchCurrentUser();
      setUser(profile);
    } catch (err) {
      console.error("Failed to fetch profile", err);
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const login = (token) => {
    localStorage.setItem('token', token);
    return fetchProfile();
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <UserContext.Provider value={{ user, loading, login, logout, refreshProfile: fetchProfile }}>
      {children}
    </UserContext.Provider>
  );
};
