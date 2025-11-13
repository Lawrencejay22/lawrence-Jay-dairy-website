import React, { useState } from 'react';
// fix: Alias User icon to UserIcon to avoid conflict with the User type.
import { Sun, Moon, LogOut, User as UserIcon, Edit, Save, X, MapPin, BookText, Share2, Copy } from 'lucide-react';
import { useAppContext } from '../App';
import Header from './Header';
// fix: Import the User type to resolve the name conflict.
import type { User } from '../types';

const InviteFriendModal: React.FC<{ user: User; onClose: () => void }> = ({ user, onClose }) => {
    const inviteLink = `${window.location.origin}${window.location.pathname}#/view/shared-diary-from-${user.name}`;
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(inviteLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold mb-4">Invite a Friend</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">Share this link with your friends to invite them to view your public diary pages.</p>
                <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 p-2 rounded-lg">
                    <input type="text" readOnly value={inviteLink} className="flex-1 bg-transparent text-sm truncate focus:outline-none" />
                    <button onClick={handleCopy} className="bg-brand-purple text-white px-3 py-1 rounded-md text-sm font-semibold flex items-center space-x-1">
                        <Copy size={14} />
                        <span>{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                </div>
                 <button onClick={onClose} className="mt-6 w-full text-center py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">Close</button>
            </div>
        </div>
    );
};

const ProfilePage: React.FC = () => {
    const { user, logout, theme, toggleTheme, friends, updateUser } = useAppContext();
    const [isEditing, setIsEditing] = useState(false);
    const [editedBio, setEditedBio] = useState(user?.bio || '');
    const [editedLocation, setEditedLocation] = useState(user?.location || '');
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

    if (!user) {
        return null; // Should be redirected by ProtectedRoute
    }
    
    const handleSave = () => {
        updateUser({ ...user, bio: editedBio, location: editedLocation });
        setIsEditing(false);
    }

    const handleCancel = () => {
        setEditedBio(user.bio || '');
        setEditedLocation(user.location || '');
        setIsEditing(false);
    }


    return (
        <>
            <Header />
            <main className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
                <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-8 rounded-xl shadow-lg">
                    {/* Profile Header */}
                    <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left">
                        <div className="relative mb-4 sm:mb-0 sm:mr-6">
                            {user.profilePictureUrl ? (
                               <img src={user.profilePictureUrl} alt={user.name} className="w-28 h-28 rounded-full object-cover ring-4 ring-white/50 dark:ring-gray-900/50" />
                            ) : (
                                <div className="w-28 h-28 rounded-full bg-gradient-to-br from-brand-pink to-brand-purple flex items-center justify-center ring-4 ring-white/50 dark:ring-gray-900/50">
                                    {/* fix: Use the aliased UserIcon component. */}
                                    <UserIcon className="w-16 h-16 text-white" />
                                </div>
                            )}
                        </div>
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{user.name}</h1>
                            <p className="text-gray-500 dark:text-gray-400 mt-1">{user.email}</p>
                            <div className="mt-4 flex items-center justify-center sm:justify-start space-x-4 text-gray-600 dark:text-gray-300">
                                {isEditing ? (
                                    <>
                                        <button onClick={handleSave} className="flex items-center space-x-1 text-sm bg-green-500 text-white px-3 py-1 rounded-full hover:bg-green-600 transition">
                                            <Save size={14} /><span>Save</span>
                                        </button>
                                        <button onClick={handleCancel} className="flex items-center space-x-1 text-sm bg-gray-500 text-white px-3 py-1 rounded-full hover:bg-gray-600 transition">
                                            <X size={14} /><span>Cancel</span>
                                        </button>
                                    </>
                                ) : (
                                    <button onClick={() => setIsEditing(true)} className="flex items-center space-x-1 text-sm bg-gray-200 dark:bg-gray-700 px-3 py-1 rounded-full hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                                        <Edit size={14} /><span>Edit Profile</span>
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                    
                    {/* Bio and Location */}
                    <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 space-y-4">
                         <div>
                            <label className="flex items-center space-x-2 text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                                <BookText size={16} /><span>Bio</span>
                            </label>
                            {isEditing ? (
                                <textarea value={editedBio} onChange={e => setEditedBio(e.target.value)} placeholder="Tell us about yourself..." className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-purple" />
                            ) : (
                                <p className="text-gray-700 dark:text-gray-200 italic">{user.bio || 'No bio yet.'}</p>
                            )}
                        </div>
                         <div>
                             <label className="flex items-center space-x-2 text-sm font-semibold text-gray-500 dark:text-gray-400 mb-2">
                                <MapPin size={16} /><span>Location</span>
                            </label>
                            {isEditing ? (
                                <input type="text" value={editedLocation} onChange={e => setEditedLocation(e.target.value)} placeholder="Where are you from?" className="w-full p-2 border rounded-md bg-white dark:bg-gray-700 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-purple" />
                            ) : (
                                <p className="text-gray-700 dark:text-gray-200">{user.location || 'No location set.'}</p>
                            )}
                        </div>
                    </div>

                    {/* Friends Section */}
                    <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">Friends ({friends.length})</h2>
                            <button onClick={() => setIsInviteModalOpen(true)} className="flex items-center space-x-2 text-white font-semibold py-2 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90 transition-opacity text-sm">
                                <Share2 size={16}/><span>Invite Friend</span>
                            </button>
                        </div>
                        {friends.length > 0 ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {friends.map(friend => (
                                    <div key={friend.id} className="text-center">
                                        <img src={friend.profilePictureUrl} alt={friend.name} className="w-16 h-16 rounded-full object-cover mx-auto ring-2 ring-white/50 dark:ring-gray-900/50" />
                                        <p className="text-sm font-medium mt-2 truncate">{friend.name}</p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                             <p className="text-center text-gray-500 dark:text-gray-400 py-4">You haven't added any friends yet.</p>
                        )}
                    </div>


                    {/* Settings & Logout */}
                    <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700 space-y-4">
                        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-4">Settings</h2>
                        <div className="flex items-center justify-between bg-white/50 dark:bg-gray-900/50 p-4 rounded-lg">
                            <span className="font-medium">Theme</span>
                            <div className="flex items-center space-x-2 bg-gray-200 dark:bg-gray-700 p-1 rounded-full">
                                <button onClick={() => theme !== 'light' && toggleTheme()} className={`p-2 rounded-full ${theme === 'light' ? 'bg-white dark:bg-gray-500 shadow' : ''}`}>
                                    <Sun size={18} />
                                </button>
                                <button onClick={() => theme !== 'dark' && toggleTheme()} className={`p-2 rounded-full ${theme === 'dark' ? 'bg-black shadow text-white' : ''}`}>
                                    <Moon size={18} />
                                </button>
                            </div>
                        </div>
                         <button onClick={logout} className="w-full flex items-center justify-center space-x-2 bg-red-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-red-600 transition-colors">
                            <LogOut size={20} />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </main>
            {isInviteModalOpen && <InviteFriendModal user={user} onClose={() => setIsInviteModalOpen(false)} />}
        </>
    );
};

export default ProfilePage;