import React, { createContext, useState, useEffect, useContext } from 'react';
import { api, getToken, setToken, removeToken, getUser, removeUser, setUser } from '../services/api';
import { toast } from '../utils/toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(null);
  const [token, setTokenState] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session from localStorage on mount
  useEffect(() => {
    const savedToken = getToken();
    const savedUser  = getUser();
    if (savedToken && savedUser) {
      setTokenState(savedToken);
      setUserState(savedUser);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const data = await api.login(email, password);
      // Persist token and user in localStorage for session continuity
      if (data?.token) setToken(data.token);
      if (data?.user) setUser(data.user);
      setTokenState(data.token);
      setUserState(data.user);
      return data;
    } catch (err) {
      toast.error(err.message || 'Invalid email or password');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (fullName, email, password) => {
    setLoading(true);
    try {
      const data = await api.register(fullName, email, password);
      return data;
    } catch (err) {
      toast.error(err.message || 'Registration failed');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch (_) {
      // best-effort: always clear local state even if server call fails
    } finally {
      removeToken();
      removeUser();
      setTokenState(null);
      setUserState(null);
    }
  };

  /**
   * Update the locally cached user object (e.g. after profile fetch).
   */
  const updateUser = (updatedUser) => {
    setUserState(updatedUser);
    setUser(updatedUser);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUser }}>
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
