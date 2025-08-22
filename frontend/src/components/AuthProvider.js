import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [authTokens, setAuthTokens] = useState(() => {
    const tokens = localStorage.getItem('authTokens');
    return tokens ? JSON.parse(tokens) : null;
  });

  const [user, setUser] = useState(null);

  useEffect(() => {
    if (authTokens) {
      // Decode token or fetch user info
      setUser({}); // Placeholder
    } else {
      setUser(null);
    }
  }, [authTokens]);

  const login = async (authorizationCode) => {
    try {
      const response = await axios.post('/oauth/token', {
        code: authorizationCode,
        grant_type: 'authorization_code',
        redirect_uri: window.location.origin + '/callback',
      });
      setAuthTokens(response.data);
      localStorage.setItem('authTokens', JSON.stringify(response.data));
    } catch (error) {
      console.error('Login failed', error);
      throw error;
    }
  };

  const logout = () => {
    setAuthTokens(null);
    setUser(null);
    localStorage.removeItem('authTokens');
  };

  const refreshToken = async () => {
    try {
      const response = await axios.post('/oauth/token', {
        grant_type: 'refresh_token',
        refresh_token: authTokens.refresh_token,
      });
      setAuthTokens(response.data);
      localStorage.setItem('authTokens', JSON.stringify(response.data));
    } catch (error) {
      console.error('Token refresh failed', error);
      logout();
    }
  };

  return (
    <AuthContext.Provider value={{ user, authTokens, login, logout, refreshToken }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
