import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

// Validate that stored auth data is complete and not corrupted
function validateSession() {
  try {
    const flag = localStorage.getItem('isAuthenticated');
    const raw  = localStorage.getItem('authUser');
    if (flag !== 'true') return { valid: false, user: null };

    const user = JSON.parse(raw);
    // Require user to be an object with at least a name or email field
    if (!user || typeof user !== 'object' || (!user.name && !user.email)) {
      // Corrupted / partial — clear and treat as unauthenticated
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('authUser');
      return { valid: false, user: null };
    }
    return { valid: true, user };
  } catch {
    // JSON parse error — corrupted storage
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('authUser');
    return { valid: false, user: null };
  }
}

export function AuthProvider({ children }) {
  // Synchronous initializer — resolves before first render, no flash
  const [isAuthenticated, setIsAuthenticated] = useState(() => validateSession().valid);
  const [user,            setUser]            = useState(() => validateSession().user);

  const login = (userData) => {
    const u = userData ?? { name: 'Kevin Gilbert', email: 'kevin.gilbert@example.com' };
    setIsAuthenticated(true);
    setUser(u);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('authUser', JSON.stringify(u));
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('authUser');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
