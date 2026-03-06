import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

const GUEST_USER = {
    name: 'Guest',
    handle: '@guest',
    avatar: null,
    totalSessions: 0,
    bestStreak: 0,
    preferences: {
        darkMode: true,
        notifications: true,
        language: 'English'
    }
};

function getRegisteredUsers() {
    const stored = localStorage.getItem('streakforge-users');
    return stored ? JSON.parse(stored) : [];
}

function saveRegisteredUsers(users) {
    localStorage.setItem('streakforge-users', JSON.stringify(users));
}

export function UserProvider({ children }) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem('streakforge-user');
        if (stored) return JSON.parse(stored);
        return GUEST_USER;
    });

    const [isLoggedIn, setIsLoggedIn] = useState(() => {
        return localStorage.getItem('streakforge-logged-in') === 'true';
    });

    useEffect(() => {
        localStorage.setItem('streakforge-user', JSON.stringify(user));
    }, [user]);

    useEffect(() => {
        localStorage.setItem('streakforge-logged-in', isLoggedIn.toString());
    }, [isLoggedIn]);

    const register = (name, email, password) => {
        const users = getRegisteredUsers();
        const existing = users.find(u => u.email === email.toLowerCase());
        if (existing) {
            return { success: false, error: 'An account with this email already exists.' };
        }

        const newUser = {
            name,
            email: email.toLowerCase(),
            password,
            handle: `@${name.toLowerCase().replace(/\s+/g, '_')}`,
            avatar: null,
            totalSessions: 0,
            bestStreak: 0,
            preferences: {
                darkMode: true,
                notifications: true,
                language: 'English'
            }
        };

        users.push(newUser);
        saveRegisteredUsers(users);

        const { password: _, ...userData } = newUser;
        setUser(userData);
        setIsLoggedIn(true);
        return { success: true };
    };

    const login = (email, password) => {
        // Guest login (no args)
        if (!email) {
            setUser(GUEST_USER);
            setIsLoggedIn(true);
            return { success: true };
        }

        const users = getRegisteredUsers();
        const found = users.find(
            u => u.email === email.toLowerCase() && u.password === password
        );

        if (!found) {
            return { success: false, error: 'Invalid email or password.' };
        }

        const { password: _, ...userData } = found;
        setUser(userData);
        setIsLoggedIn(true);
        return { success: true };
    };

    const logout = () => {
        setIsLoggedIn(false);
        setUser(GUEST_USER);
        localStorage.removeItem('streakforge-logged-in');
        localStorage.removeItem('streakforge-user');
    };

    const updatePreference = (key, value) => {
        setUser(prev => ({
            ...prev,
            preferences: { ...prev.preferences, [key]: value }
        }));
    };

    const updateUser = (updates) => {
        setUser(prev => ({ ...prev, ...updates }));
    };

    return (
        <UserContext.Provider value={{
            user,
            isLoggedIn,
            login,
            logout,
            register,
            updatePreference,
            updateUser
        }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (!context) throw new Error('useUser must be used within UserProvider');
    return context;
}
