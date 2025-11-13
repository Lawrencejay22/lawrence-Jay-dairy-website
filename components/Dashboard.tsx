
import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../App';
import { DiaryPage } from '../types';
import { BookOpen, Plus, Trash2, Edit, Share2 } from 'lucide-react';
import { QRCodeSVG as QRCode } from 'qrcode.react';
import Header from './Header';

const ShareModal: React.FC<{ page: DiaryPage, onClose: () => void }> = ({ page, onClose }) => {
    const { updatePage } = useAppContext();
    const [isPublic, setIsPublic] = useState(page.isPublic);
    const [password, setPassword] = useState(page.password || '');
    const shareUrl = `${window.location.origin}${window.location.pathname}#/view/${page.id}`;
    const qrCodeContainerRef = useRef<HTMLDivElement>(null);

    const handleSaveSettings = () => {
        updatePage({ ...page, isPublic, password: isPublic ? password : '' });
        onClose();
    };

    const handlePrint = () => {
        const svgString = qrCodeContainerRef.current?.innerHTML;
        if (!svgString) return;

        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(`
                <html>
                    <head><title>Print QR Code</title></head>
                    <body style="text-align: center; padding-top: 50px; font-family: sans-serif;">
                        <h2>Diary Page: ${page.title}</h2>
                        <p style="margin-bottom: 20px;">${shareUrl}</p>
                        ${svgString}
                        <script>
                           window.onload = function() {
                                window.print();
                                window.close();
                           }
                        </script>
                    </body>
                </html>
            `);
            printWindow.document.close();
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md" onClick={e => e.stopPropagation()}>
                <h3 className="text-xl font-bold mb-4">Share "{page.title}"</h3>
                <div className="flex flex-col items-center justify-center p-4 border rounded-lg dark:border-gray-600">
                    <div ref={qrCodeContainerRef}>
                        <QRCode value={shareUrl} size={192} bgColor="transparent" fgColor={document.documentElement.classList.contains('dark') ? '#FFF' : '#000'}/>
                    </div>
                    <a href={shareUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-brand-purple hover:underline mt-4 break-all">{shareUrl}</a>
                </div>

                <div className="mt-6 space-y-4">
                     <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" checked={isPublic} onChange={(e) => setIsPublic(e.target.checked)} className="form-checkbox h-5 w-5 text-brand-purple rounded" />
                        <span className="text-gray-700 dark:text-gray-300">Enable public sharing</span>
                    </label>

                    {isPublic && (
                        <div>
                             <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" htmlFor="share-password">
                                Optional Password
                            </label>
                            <input
                                id="share-password"
                                type="text"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Leave blank for no password"
                                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple bg-white dark:bg-gray-700"
                            />
                        </div>
                    )}
                </div>
                
                <div className="mt-6 flex justify-between items-center space-x-3">
                    <button onClick={handlePrint} className="flex-1 text-center py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">Print QR Code</button>
                    <button onClick={handleSaveSettings} className="flex-1 text-white font-bold py-2 px-4 rounded-lg bg-gradient-to-r from-brand-pink to-brand-purple hover:opacity-90 transition">Save & Close</button>
                </div>
            </div>
        </div>
    );
};


const DiaryCard: React.FC<{ page: DiaryPage; onDelete: (id: string) => void; onShare: (page: DiaryPage) => void }> = ({ page, onDelete, onShare }) => {
    const navigate = useNavigate();
    const contentPreview = page.content.length > 100 ? `${page.content.substring(0, 100)}...` : page.content;
    
    return (
        <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-xl shadow-lg p-6 flex flex-col justify-between transition-transform hover:scale-105">
            <div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">{page.title}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{new Date(page.createdAt).toLocaleString()}</p>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{contentPreview}</p>
            </div>
            <div className="flex items-center justify-end space-x-2 mt-6">
                <button onClick={() => navigate(`/edit/${page.id}`)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"><Edit size={18} /></button>
                <button onClick={() => onShare(page)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"><Share2 size={18} /></button>
                <button onClick={() => onDelete(page.id)} className="p-2 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50 text-red-500 transition"><Trash2 size={18} /></button>
            </div>
        </div>
    );
};


const Dashboard: React.FC = () => {
    const { pages, deletePage } = useAppContext();
    const navigate = useNavigate();
    const [sharingPage, setSharingPage] = useState<DiaryPage | null>(null);

    const handleDelete = (pageId: string) => {
        deletePage(pageId);
    };
    
    return (
        <>
        <Header />
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-3xl font-bold">Your Diary Pages</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Create and manage your personal diary entries</p>
                </div>
            </div>

            {pages.length === 0 ? (
                <div className="text-center bg-white/50 dark:bg-gray-800/50 rounded-xl shadow-lg p-12 mt-10">
                    <BookOpen size={48} className="mx-auto text-gray-400" />
                    <h3 className="mt-4 text-xl font-semibold">No pages yet</h3>
                    <p className="mt-1 text-gray-500">Start your diary journey by creating your first page</p>
                    <button onClick={() => navigate('/new')} className="mt-6 bg-gradient-to-r from-brand-pink to-brand-purple text-white font-bold py-2 px-5 rounded-lg hover:opacity-90 transition">
                       + Create First Page
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {pages.map(page => (
                        <DiaryCard key={page.id} page={page} onDelete={handleDelete} onShare={setSharingPage}/>
                    ))}
                </div>
            )}
             <button onClick={() => navigate('/new')} className="sm:hidden fixed bottom-6 right-6 bg-gradient-to-r from-brand-pink to-brand-purple text-white p-4 rounded-full shadow-lg">
                <Plus size={24} />
            </button>
        </main>
        {sharingPage && <ShareModal page={sharingPage} onClose={() => setSharingPage(null)} />}
        </>
    );
};

export default Dashboard;
