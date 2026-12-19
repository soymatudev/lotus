import { createContext, useState, useEffect, useCallback } from 'react';
import { AuthService } from '../../features/auth/services/authService';

// eslint-disable-next-line react-refresh/only-export-components
export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async (cveEmpresa = null) => {
    try {
      const userProfile = await AuthService.getProfile(cveEmpresa);
      setUser(userProfile);
      return userProfile;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const userProfile = await AuthService.getProfile();
        if (active) setUser(userProfile);
      } catch {
        console.log('No active session found.');
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    init();
    return () => {
      active = false;
    };
  }, []);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      await AuthService.logoutUser();
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      setUser(null);
    }
  };

  const authContextValue = {
    user,
    loading,
    login,
    logout,
    refreshProfile,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};
