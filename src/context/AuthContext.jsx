import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser, fetchProfile } from '../services/authService';
import { setAuthToken } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const navigate = useNavigate();

  const saveToken = (authToken) => {
    localStorage.setItem('authToken', authToken);
    setAuthToken(authToken);
    setToken(authToken);
  };

  const clearAuth = () => {
    localStorage.removeItem('authToken');
    setAuthToken(null);
    setToken(null);
    setUser(null);
  };

  const loadProfile = async () => {
    const storedToken = localStorage.getItem('authToken');
    if (!storedToken) {
      setAuthLoading(false);
      return;
    }

    try {
      setAuthToken(storedToken);
      setToken(storedToken);
      const { user: profile } = await fetchProfile();
      setUser(profile);
    } catch (error) {
      clearAuth();
      console.error('Profile load failed', error);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleRegister = async (values) => {
    try {
      const { token: authToken, user: profile } = await registerUser(values);
      saveToken(authToken);
      setUser(profile);
      navigate('/home');
    } catch (error) {
      throw error;
    }
  };

  const handleLogin = async (credentials) => {
    try {
      const { token: authToken, user: profile } = await loginUser(credentials);
      saveToken(authToken);
      setUser(profile);
      navigate('/home');
    } catch (error) {
      throw error;
    }
  };

  const handleLogout = () => {
    clearAuth();
    showToast('success', 'You have been logged out.');
    navigate('/login');
  };

  const value = useMemo(
    () => ({
      user,
      token,
      authLoading,
      isAuthenticated: Boolean(user),
      login: handleLogin,
      register: handleRegister,
      logout: handleLogout,
    }),
    [user, token, authLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
