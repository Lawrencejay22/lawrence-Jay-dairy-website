
import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { useAppContext } from '../App';

const GoogleIcon: React.FC = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current">
        <title>Google</title>
        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.02 1.02-2.3 2.04-4.58 2.04-3.81 0-6.9-3.1-6.9-7s3.09-7 6.9-7c2.11 0 3.33.85 4.1 1.63l2.67-2.58C18.07 3.32 15.61 2 12.48 2c-5.48 0-9.94 4.46-9.94 9.94s4.46 9.94 9.94 9.94c3.07 0 5.24-.99 6.9-2.63 1.73-1.68 2.24-4.27 2.24-6.31 0-.6-.05-1.18-.16-1.72h-9.3z"/>
    </svg>
);
const FacebookIcon: React.FC = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current">
        <title>Facebook</title>
        <path d="M23.998 12c0-6.627-5.373-12-12-12S0 5.373 0 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.61 22.954 24 17.99 24 12z"/>
    </svg>
);
const InstagramIcon: React.FC = () => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 fill-current">
        <title>Instagram</title>
        <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.784.305-1.455.717-2.126 1.387S.935 3.356.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.783.718 1.455 1.387 2.126.67.67 1.344 1.079 2.126 1.387.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.783-.305 1.455-.718 2.126-1.387.67-.67 1.079-1.344 1.387-2.126.296-.765.499-1.636.558-2.913.06-1.277.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.148-.558-2.913-.305-.784-.718-1.455-1.387-2.126C21.314.935 20.644.523 19.86.22c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.056 1.17-.249 1.805-.413 2.227-.217.562-.477.96-.896 1.382-.42.419-.819.679-1.381.896-.422.164-1.057.36-2.227.413-1.266.057-1.646.07-4.85.07s-3.585-.015-4.85-.074c-1.17-.056-1.805-.249-2.227-.413-.562-.217-.96-.477-1.382-.896-.419-.42-.679-.819-.896-1.381-.164-.422-.36-1.057-.413-2.227-.057-1.266-.07-1.646-.07-4.85s.015-3.585.074-4.85c.056-1.17.249 1.805.413-2.227.217-.562.477.96.896-1.382.42-.419.819-.679 1.381-.896.422-.164 1.057.36 2.227-.413 1.266-.057 1.646-.07 4.85-.07zM12 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/>
    </svg>
);

const LoginPage: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('you@example.com');
    const [password, setPassword] = useState('password');
    const { login } = useAppContext();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        login(email);
    };

    const handleSocialLogin = (provider: string) => {
        if (provider === 'google') {
            login('jane.doe@google.com'); // Use a special email to trigger mock data
        } else {
            login(`user@${provider}.com`);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <div className="text-center mb-8">
                <div className="inline-block p-4 bg-white/50 dark:bg-gray-800/50 rounded-full shadow-lg mb-4">
                    <BookOpen className="w-12 h-12 text-brand-purple" />
                </div>
                <h1 className="text-4xl font-bold text-gray-800 dark:text-white">My Diary</h1>
                <p className="text-gray-600 dark:text-gray-300 mt-2">Your private digital diary with secure sharing</p>
            </div>

            <div className="w-full max-w-md bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
                <h2 className="text-2xl font-semibold text-center text-gray-700 dark:text-gray-200 mb-2">Welcome</h2>
                <p className="text-center text-gray-500 dark:text-gray-400 mb-6">Sign in or create an account to start</p>
                
                <div className="flex border-b border-gray-200 dark:border-gray-600 mb-6">
                    <button onClick={() => setIsLogin(true)} className={`flex-1 py-2 text-sm font-medium ${isLogin ? 'text-brand-purple border-b-2 border-brand-purple' : 'text-gray-500'}`}>Login</button>
                    <button onClick={() => setIsLogin(false)} className={`flex-1 py-2 text-sm font-medium ${!isLogin ? 'text-brand-purple border-b-2 border-brand-purple' : 'text-gray-500'}`}>Register</button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple bg-white dark:bg-gray-700"
                            placeholder="you@example.com"
                            required
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-purple bg-white dark:bg-gray-700"
                            placeholder="********"
                            required
                        />
                    </div>
                    <button type="submit" className="w-full text-white font-bold py-3 px-4 rounded-lg bg-gradient-to-r from-brand-pink to-brand-purple hover:opacity-90 transition-opacity duration-300">
                        {isLogin ? 'Sign In' : 'Create Account'}
                    </button>
                </form>

                <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-300 dark:border-gray-600"></span>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white/80 dark:bg-gray-800/80 px-2 text-gray-500 dark:text-gray-400">Or continue with</span>
                    </div>
                </div>

                <div className="flex justify-center space-x-4 text-gray-600 dark:text-gray-300">
                    <button onClick={() => handleSocialLogin('google')} className="p-3 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                        <GoogleIcon />
                    </button>
                     <button onClick={() => handleSocialLogin('facebook')} className="p-3 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                        <FacebookIcon />
                    </button>
                     <button onClick={() => handleSocialLogin('instagram')} className="p-3 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                        <InstagramIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
