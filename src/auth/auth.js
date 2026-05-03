// src/auth/auth.js

const DEMO_USERS = [
  { email: 'admin@eyounstay.com', password: 'admin123', role: 'admin' },
  { email: 'student@eyounstay.com', password: 'student123', role: 'student' },
  { email: 'proprietor@eyounstay.com', password: 'owner123', role: 'proprietor' },
];

const AUTH_KEY = 'eyounstay_auth_user';

export const login = (email, password) => {
  const user = DEMO_USERS.find((u) => u.email === email && u.password === password);
  
  if (user) {
    const userData = { email: user.email, role: user.role };
    localStorage.setItem(AUTH_KEY, JSON.stringify(userData));
    return userData;
  }
  
  return null;
};

export const logout = () => {
  localStorage.removeItem(AUTH_KEY);
};

export const getUser = () => {
  const storedUser = localStorage.getItem(AUTH_KEY);
  if (storedUser) {
    try {
      return JSON.parse(storedUser);
    } catch (e) {
      console.error("Failed to parse user from local storage", e);
      return null;
    }
  }
  return null;
};
