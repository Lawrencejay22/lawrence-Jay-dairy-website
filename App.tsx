
import React, { createContext, useContext, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { useDiaryStore, DiaryStore } from './hooks/useDiaryStore';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import DiaryEditor from './components/DiaryEditor';
import PublicDiaryView from './components/PublicDiaryView';
import ProfilePage from './components/ProfilePage';
import { User } from './types';

// Extend DiaryStore to include new properties
export interface AppContextType extends DiaryStore {
    friends: User[];
    updateUser: (user: User) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};

const ProtectedRoute: React.FC = () => {
    const { user } = useAppContext();
    return user ? <Outlet /> : <Navigate to="/login" replace />;
};

const App: React.FC = () => {
    const store = useDiaryStore();

    useEffect(() => {
        if (store.theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [store.theme]);

    return (
        <AppContext.Provider value={store}>
            <div className="min-h-screen bg-gradient-to-br from-sky-100 to-indigo-200 dark:from-slate-800 dark:via-slate-900 dark:to-black text-gray-800 dark:text-gray-200">
                <HashRouter>
                    <Routes>
                        <Route path="/login" element={store.user ? <Navigate to="/" replace /> : <LoginPage />} />
                        <Route path="/view/:pageId" element={<PublicDiaryView />} />
                        <Route element={<ProtectedRoute />}>
                            <Route path="/" element={<Dashboard />} />
                            <Route path="/new" element={<DiaryEditor />} />
                            <Route path="/edit/:pageId" element={<DiaryEditor />} />
                            <Route path="/profile" element={<ProfilePage />} />
                        </Route>
                        <Route path="*" element={<Navigate to={store.user ? "/" : "/login"} replace />} />
                    </Routes>
                </HashRouter>
            </div>
        </AppContext.Provider>
    );
};

export default App;
