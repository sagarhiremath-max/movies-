import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('netflix-session');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const signup = async (email, password, name) => {
        const users = JSON.parse(localStorage.getItem('netflix-users') || '[]');
        if (users.find(u => u.email === email)) {
            throw new Error("User already exists");
        }
        const newUser = { email, password, name };
        users.push(newUser);
        localStorage.setItem('netflix-users', JSON.stringify(users));
        return newUser;
    };

    const login = async (email, password) => {
        const users = JSON.parse(localStorage.getItem('netflix-users') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (!foundUser) {
            throw new Error("Invalid credentials");
        }

        // Don't store password in session
        const sessionUser = { email: foundUser.email, name: foundUser.name };
        setUser(sessionUser);
        localStorage.setItem('netflix-session', JSON.stringify(sessionUser));
        return sessionUser;
    };

    const logout = () => {
        localStorage.removeItem('netflix-session');
        setUser(null);
    };

    const value = {
        user,
        signup,
        login,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
