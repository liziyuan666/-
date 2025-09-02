import { createContext } from "react";

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
}

export const AuthContext = createContext({
  isAuthenticated: false,
  user: null as User | null,
  setIsAuthenticated: (value: boolean) => {},
  setUser: (user: User | null) => {},
  login: (email: string, password: string) => Promise<boolean>,
  register: (username: string, email: string, password: string) => Promise<boolean>,
  logout: () => {},
});