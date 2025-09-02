import { Routes, Route, Navigate } from "react-router-dom";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import CreatePost from "@/pages/CreatePost";
import Profile from "@/pages/Profile";
import { useState, useEffect } from "react";
import { AuthContext, User } from '@/contexts/authContext';
import Navigation from "@/components/Navigation";

// Mock user data storage
const USER_STORAGE_KEY = 'melody_pig_users';
const CURRENT_USER_KEY = 'melody_pig_current_user';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  // Initialize auth state from localStorage
  useEffect(() => {
    const currentUser = localStorage.getItem(CURRENT_USER_KEY);
    if (currentUser) {
      setUser(JSON.parse(currentUser));
      setIsAuthenticated(true);
    }
    
    // Initialize users storage if not exists
    if (!localStorage.getItem(USER_STORAGE_KEY)) {
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify([]));
    }
  }, []);

  // Register new user
  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || '[]');
    
    // Check if email already exists
    if (users.some((u: User & { password: string }) => u.email === email)) {
      return false;
    }
    
    // Create new user
    const newUser: User & { password: string } = {
      id: Date.now().toString(),
      username,
      email,
      password,
      avatar: `https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=cartoon%20pig%20avatar%20${username}`
    };
    
    users.push(newUser);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(users));
    
    // Login the new user
    const userWithoutPassword: User = {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      avatar: newUser.avatar
    };
    
    setUser(userWithoutPassword);
    setIsAuthenticated(true);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
    
    return true;
  };

  // Login user
  const login = async (email: string, password: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || '[]');
    const foundUser = users.find((u: User & { password: string }) => 
      u.email === email && u.password === password
    );
    
    if (!foundUser) {
      return false;
    }
    
    const userWithoutPassword: User = {
      id: foundUser.id,
      username: foundUser.username,
      email: foundUser.email,
      avatar: foundUser.avatar
    };
    
    setUser(userWithoutPassword);
    setIsAuthenticated(true);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
    
    return true;
  };

  // Logout user
  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, user, setIsAuthenticated, setUser, login, register, logout }}
    >
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Navigation />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={isAuthenticated ? <Navigate to="/" /> : <Login />} />
            <Route path="/register" element={isAuthenticated ? <Navigate to="/" /> : <Register />} />
            <Route path="/create" element={isAuthenticated ? <CreatePost /> : <Navigate to="/login" />} />
            <Route path="/profile" element={isAuthenticated ? <Profile /> : <Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </AuthContext.Provider>
  );
}
