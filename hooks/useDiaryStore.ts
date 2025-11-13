
import { useState, useEffect, useCallback } from 'react';
import { User, DiaryPage } from '../types';

export interface DiaryStore {
    user: User | null;
    pages: DiaryPage[];
    friends: User[];
    theme: 'light' | 'dark';
    loading: boolean;
    login: (email: string) => void;
    logout: () => void;
    addPage: (page: Omit<DiaryPage, 'id' | 'userId' | 'createdAt'>) => void;
    updatePage: (page: DiaryPage) => void;
    deletePage: (pageId: string) => void;
    toggleTheme: () => void;
    getPage: (pageId: string) => DiaryPage | undefined;
    updateUser: (user: User) => void;
}

const MOCK_PAGES_KEY_PREFIX = 'diary_pages_';
const MOCK_FRIENDS_KEY_PREFIX = 'diary_friends_';
const MOCK_USER_KEY = 'diary_user';
const THEME_KEY = 'diary_theme';

const MOCK_FRIENDS: User[] = [
    { id: 'friend_1', name: 'Alex Ray', email: 'alex@example.com', profilePictureUrl: 'https://i.pravatar.cc/150?u=alex@example.com' },
    { id: 'friend_2', name: 'Jordan Lee', email: 'jordan@example.com', profilePictureUrl: 'https://i.pravatar.cc/150?u=jordan@example.com' },
    { id: 'friend_3', name: 'Casey Morgan', email: 'casey@example.com', profilePictureUrl: 'https://i.pravatar.cc/150?u=casey@example.com' },
];

export const useDiaryStore = (): DiaryStore => {
    const [user, setUser] = useState<User | null>(() => {
        try {
            const item = window.localStorage.getItem(MOCK_USER_KEY);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            return null;
        }
    });

    const [pages, setPages] = useState<DiaryPage[]>([]);
    const [friends, setFriends] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        const storedTheme = window.localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null;
        return storedTheme || 'light';
    });

    const getPagesKey = useCallback(() => user ? `${MOCK_PAGES_KEY_PREFIX}${user.id}` : null, [user]);
    const getFriendsKey = useCallback(() => user ? `${MOCK_FRIENDS_KEY_PREFIX}${user.id}` : null, [user]);

    useEffect(() => {
        setLoading(true);
        const pagesKey = getPagesKey();
        const friendsKey = getFriendsKey();
        if (pagesKey) {
            try {
                const item = window.localStorage.getItem(pagesKey);
                setPages(item ? JSON.parse(item) : []);
            } catch (error) {
                setPages([]);
            }
        } else {
            setPages([]);
        }
        if (friendsKey) {
            try {
                const item = window.localStorage.getItem(friendsKey);
                setFriends(item ? JSON.parse(item) : []);
            } catch (error) {
                setFriends([]);
            }
        } else {
            setFriends([]);
        }
        setLoading(false);
    }, [user, getPagesKey, getFriendsKey]);
    
    useEffect(() => {
        try {
            if (user) {
                window.localStorage.setItem(MOCK_USER_KEY, JSON.stringify(user));
            } else {
                window.localStorage.removeItem(MOCK_USER_KEY);
            }
        } catch (error) {
            console.error("Failed to save user to localStorage", error);
        }
    }, [user]);

    useEffect(() => {
        const pagesKey = getPagesKey();
        if (pagesKey) {
            try {
                window.localStorage.setItem(pagesKey, JSON.stringify(pages));
            } catch (error) {
                console.error("Failed to save pages to localStorage", error);
            }
        }
    }, [pages, getPagesKey]);
    
    useEffect(() => {
        const friendsKey = getFriendsKey();
        if (friendsKey) {
            try {
                window.localStorage.setItem(friendsKey, JSON.stringify(friends));
            } catch (error) {
                console.error("Failed to save friends to localStorage", error);
            }
        }
    }, [friends, getFriendsKey]);

    useEffect(() => {
        window.localStorage.setItem(THEME_KEY, theme);
    }, [theme]);

    const login = (email: string) => {
        let newUser: User;
        let newFriends: User[] = [];
        if (email === 'jane.doe@google.com') {
            newUser = {
                id: `user_${Date.now()}`,
                email: 'jane.doe@google.com',
                name: 'Jane Doe',
                profilePictureUrl: `https://i.pravatar.cc/150?u=jane.doe@google.com`,
                bio: 'Lover of coffee, code, and creative writing. Exploring the world one diary entry at a time.',
                location: 'San Francisco, CA'
            };
            newFriends = MOCK_FRIENDS;
        } else {
            newUser = {
                id: `user_${Date.now()}`,
                email,
                name: email.split('@')[0],
                bio: '',
                location: '',
                profilePictureUrl: `https://i.pravatar.cc/150?u=${email}`
            };
        }
        setUser(newUser);
        setFriends(newFriends);
        setPages([]);
    };

    const logout = () => {
        setUser(null);
        setPages([]);
        setFriends([]);
    };
    
    const updateUser = (updatedUser: User) => {
        if(user && user.id === updatedUser.id) {
            setUser(updatedUser);
        }
    };

    const addPage = (page: Omit<DiaryPage, 'id' | 'userId' | 'createdAt'>) => {
        if (!user) return;
        const newPage: DiaryPage = {
            ...page,
            id: `page_${Date.now()}`,
            userId: user.id,
            createdAt: new Date().toISOString(),
        };
        setPages(prev => [newPage, ...prev]);
    };

    const updatePage = (updatedPage: DiaryPage) => {
        setPages(prev => prev.map(p => p.id === updatedPage.id ? updatedPage : p));
    };

    const deletePage = (pageId: string) => {
        setPages(prev => prev.filter(p => p.id !== pageId));
    };

    const toggleTheme = () => {
        setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
    };

    const getPage = (pageId: string): DiaryPage | undefined => {
        const allKeys = Object.keys(localStorage);
        for (const key of allKeys) {
            if (key.startsWith(MOCK_PAGES_KEY_PREFIX)) {
                const storedPages: DiaryPage[] = JSON.parse(localStorage.getItem(key) || '[]');
                const foundPage = storedPages.find(p => p.id === pageId);
                if (foundPage) return foundPage;
            }
        }
        return undefined;
    };

    return { user, pages, friends, theme, loading, login, logout, addPage, updatePage, deletePage, toggleTheme, getPage, updateUser };
};
