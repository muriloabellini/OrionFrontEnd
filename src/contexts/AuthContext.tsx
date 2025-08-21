import React, { createContext, useContext, useState, ReactNode } from 'react';

interface User {
  email: string;
  role: 'admin' | 'user';
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Credenciais de teste
    const testCredentials = {
      admin: { email: "admin@orionbank.com", password: "admin123", name: "Administrador" },
      user: { email: "cliente@orionbank.com", password: "cliente123", name: "Cliente" }
    };

    if (email === testCredentials.admin.email && password === testCredentials.admin.password) {
      setUser({
        email: testCredentials.admin.email,
        role: 'admin',
        name: testCredentials.admin.name
      });
      return true;
    } else if (email === testCredentials.user.email && password === testCredentials.user.password) {
      setUser({
        email: testCredentials.user.email,
        role: 'user',
        name: testCredentials.user.name
      });
      return true;
    }

    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};