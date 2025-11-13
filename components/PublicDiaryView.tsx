
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../App';
import { DiaryPage } from '../types';
import { Lock, Sparkles, Loader2 } from 'lucide-react';
import { summarizeEntry } from '../services/geminiService';

const PublicDiaryView: React.FC = () => {
    const { pageId } = useParams<{ pageId: string }>();
    const { getPage } = useAppContext();

    const [page, setPage] = useState<DiaryPage | null | undefined>(undefined);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const [summary, setSummary] = useState('');
    const [isSummarizing, setIsSummarizing] = useState(false);

    useEffect(() => {
        if (pageId) {
            const foundPage = getPage(pageId);
            setPage(foundPage);
            if (foundPage && foundPage.isPublic && !foundPage.password) {
                setIsAuthenticated(true);
            }
        }
    }, [pageId, getPage]);
    
    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (page && page.password === password) {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Incorrect password.');
        }
    };
    
    const handleSummarize = async () => {
        if (!page) return;
        setIsSummarizing(true);
        setSummary('');
        try {
            const result = await summarizeEntry(page.content);
            setSummary(result);
        } catch (err) {
            setSummary('Sorry, I couldn\'t generate a summary right now.');
            console.error(err);
        } finally {
            setIsSummarizing(false);
        }
    };

    if (page === undefined) {
        return <div className="flex items-center justify-center min-h-screen text-xl">Loading page...</div>;
    }

    if (page === null || !page.isPublic) {
        return <div className="flex items-center justify-center min-h-screen text-xl">This page is not public or does not exist.</div>;
    }

    if (!isAuthenticated) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="w-full max-w-sm bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
                    <div className="text-center">
                        <Lock className="mx-auto w-12 h-12 text-brand-purple mb-4" />
                        <h2 className="text-2xl font-bold mb-2">Password Protected</h2>
                        <p className="text-gray-500 dark:text-gray-400 mb-6">Please enter the password to view this page.</p>
                    </div>
                    <form onSubmit={handlePasswordSubmit}>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple bg-white dark:bg-gray-700"
                            placeholder="Enter password"
                        />
                        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                        <button type="submit" className="mt-4 w-full text-white font-bold py-2 px-4 rounded-lg bg-gradient-to-r from-brand-pink to-brand-purple hover:opacity-90 transition-opacity">
                            Unlock
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm p-8 md:p-12 rounded-xl shadow-lg">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-2">{page.title}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">Published on {new Date(page.createdAt).toLocaleDateString()}</p>
                <div className="prose prose-lg dark:prose-invert max-w-none whitespace-pre-wrap">
                    {page.content}
                </div>
                 <div className="mt-10 border-t pt-6 dark:border-gray-600">
                    <button onClick={handleSummarize} disabled={isSummarizing} className="flex items-center space-x-2 text-white font-semibold py-2 px-4 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600 hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed">
                        {isSummarizing ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                        <span>{isSummarizing ? 'Thinking...' : 'Summarize with Gemini'}</span>
                    </button>
                    {summary && (
                        <div className="mt-4 p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
                            <p className="text-blue-800 dark:text-blue-200">{summary}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PublicDiaryView;
