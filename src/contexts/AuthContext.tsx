import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

export type UserRole = 'admin' | 'technician' | 'user';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  avatar?: string;
  phone?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: RegisterData) => Promise<void>;
  updateUser: (data: Partial<AuthUser>) => void;
  isLoading: boolean;
  isAuthenticated: boolean;
  isTechnician: boolean;
  isAdmin: boolean;
}

export interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: UserRole;
  department?: string;
}

// Credenciais mock para demonstração
const MOCK_CREDENTIALS: Record<string, { password: string; user: AuthUser }> = {
  'tecnico@empresa.com': {
    password: 'suporte123',
    user: {
      id: 'usr-tech-1',
      name: 'Carlos Eduardo',
      email: 'tecnico@empresa.com',
      role: 'technician',
      department: 'TI / Suporte',
      phone: '(11) 99999-1111',
    },
  },
  'usuario@empresa.com': {
    password: 'user123',
    user: {
      id: 'usr-user-1',
      name: 'Ana Silva',
      email: 'usuario@empresa.com',
      role: 'user',
      department: 'Recursos Humanos',
      phone: '(11) 98888-2222',
    },
  },
  'admin@empresa.com': {
    password: 'admin123',
    user: {
      id: 'usr-admin-1',
      name: 'Marcos Paulo',
      email: 'admin@empresa.com',
      role: 'admin',
      department: 'TI / Gestão',
      phone: '(11) 97777-3333',
    },
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('stitch_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('stitch_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 700)); // Simula latência

    const lowerEmail = email.toLowerCase().trim();
    const match = MOCK_CREDENTIALS[lowerEmail];

    if (!match || match.password !== password) {
      setIsLoading(false);
      throw new Error('E-mail ou senha inválidos.');
    }

    setUser(match.user);
    localStorage.setItem('stitch_user', JSON.stringify(match.user));
    setIsLoading(false);
  };

  const register = async (data: RegisterData): Promise<void> => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    // Verifica se e-mail já existe
    if (MOCK_CREDENTIALS[data.email.toLowerCase()]) {
      setIsLoading(false);
      throw new Error('Este e-mail já está cadastrado.');
    }

    const newUser: AuthUser = {
      id: `usr-${Date.now()}`,
      name: data.name,
      email: data.email.toLowerCase(),
      role: data.role,
      department: data.department || 'Não informado',
      phone: data.phone,
    };

    setUser(newUser);
    localStorage.setItem('stitch_user', JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('stitch_user');
    window.location.href = '/login';
  };

  const updateUser = (data: Partial<AuthUser>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem('stitch_user', JSON.stringify(updated));
  };

  const isTechnician = user?.role === 'technician' || user?.role === 'admin';
  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      register,
      updateUser,
      isLoading,
      isAuthenticated: !!user,
      isTechnician,
      isAdmin,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
