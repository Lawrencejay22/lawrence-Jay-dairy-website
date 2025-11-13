
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppContext } from '../App';
import { ArrowLeft, Save } from 'lucide-react';
import { DiaryPage } from '../types';

const DiaryEditor: React.FC = () => {
    const { pageId } = useParams<{ pageId: string }>();
    const navigate = useNavigate();
    const { addPage, updatePage, pages } = useAppContext();

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [currentPage, setCurrentPage] = useState<DiaryPage | null>(null);

    useEffect(() => {
        if (pageId) {
            const pageToEdit = pages.find(p => p.id === pageId);
            if (pageToEdit) {
                setTitle(pageToEdit.title);
                setContent(pageToEdit.content);
                setIsEditing(true);
                setCurrentPage(pageToEdit);
            } else {
                navigate('/'); // Page not found
            }
        }
    }, [pageId, pages, navigate]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title.trim() === '' || content.trim() === '') {
            alert('Title and content cannot be empty.');
            return;
        }

        if (isEditing && currentPage) {
            updatePage({ ...currentPage, title, content });
        } else {
            addPage({ title, content, isPublic: false, password: '' });
        }
        navigate('/');
    };

    return (
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 min-h-screen">
            <div className="flex items-center mb-8">
                <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors mr-4">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-3xl font-bold">{isEditing ? 'Edit Page' : 'New Page'}</h1>
            </div>

            <form onSubmit={handleSubmit} className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-8 rounded-xl shadow-lg">
                <div className="mb-6">
                    <label htmlFor="title" className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-2">Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full text-2xl font-semibold p-3 border-b-2 border-gray-300 dark:border-gray-600 bg-transparent focus:outline-none focus:border-brand-purple transition-colors"
                        placeholder="A new day..."
                    />
                </div>
                <div className="mb-6">
                     <label htmlFor="content" className="block text-lg font-medium text-gray-700 dark:text-gray-200 mb-2">Content</label>
                    <textarea
                        id="content"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        className="w-full h-96 p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-purple transition-colors"
                        placeholder="Write your thoughts here..."
                    />
                </div>
                <div className="flex justify-end">
                    <button type="submit" className="flex items-center space-x-2 bg-gradient-to-r from-brand-pink to-brand-purple text-white font-bold py-3 px-6 rounded-lg hover:opacity-90 transition-opacity">
                        <Save size={20} />
                        <span>{isEditing ? 'Save Changes' : 'Create Page'}</span>
                    </button>
                </div>
            </form>
        </div>
    );
};

export default DiaryEditor;
