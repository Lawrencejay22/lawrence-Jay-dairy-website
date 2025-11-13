
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { BookOpen, LogOut, Moon, Plus, Sun, User as UserIcon } from 'lucide-react';

const Header: React.FC = () => {
    const { user, logout, theme, toggleTheme } = useAppContext();
    const navigate = useNavigate();

    return (
        <header className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm shadow-md sticky top-0 z-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-4 cursor-pointer" onClick={() => navigate('/')}>
                        <BookOpen className="h-8 w-8 text-brand-purple" />
                        <div>
                           <h1 className="text-xl font-bold text-gray-800 dark:text-white">My Diary</h1>
                           {user && <p className="text-xs text-gray-500 dark:text-gray-400">Welcome, {user.name}</p>}
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 sm:space-x-4">
                        <button onClick={() => navigate('/new')} className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-brand-pink to-brand-purple text-white px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity">
                            <Plus size={16} />
                            <span>New Page</span>
                        </button>
                        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                         <button onClick={() => navigate('/profile')} className="w-8 h-8 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple dark:focus:ring-offset-gray-800">
                             {user?.profilePictureUrl ? (
                                <img src={user.profilePictureUrl} alt={user.name} className="w-full h-full rounded-full object-cover" />
                            ) : (
                                <div className="w-full h-full rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                                    <UserIcon size={20} className="text-gray-600 dark:text-gray-300"/>
                                </div>
                            )}
                        </button>
                        <button onClick={logout} className="flex items-center space-x-2 bg-gray-200 dark:bg-gray-700 px-3 py-2 rounded-lg text-sm font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">
                           <LogOut size={16} />
                           <span className="hidden sm:inline">Logout</span>
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
