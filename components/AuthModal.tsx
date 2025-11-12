import React, { useState, useContext } from 'react';
import { XMarkIcon, EyeIcon, EyeSlashIcon } from './icons';
import { supabase } from '../services/supabaseClient';
import { LanguageContext } from '../locales';

interface AuthModalProps {
    mode: 'login' | 'signup';
    onClose: () => void;
    onAuthSuccess: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ mode: initialMode, onClose, onAuthSuccess }) => {
    const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { t } = useContext(LanguageContext);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!supabase) {
            setError("Authentication is not configured. Please contact the site administrator.");
            return;
        }

        if (mode === 'signup' && !name) {
            setError(t('errorEnterFullName'));
            return;
        }
        if (!email || !password) {
            setError(t('errorEnterEmailPassword'));
            return;
        }
        
        setIsLoading(true);
        setError('');

        if (mode === 'signup') {
            const { error: signUpError } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: {
                        full_name: name,
                    },
                },
            });
            if (signUpError) {
                setError(signUpError.message);
            } else {
                onAuthSuccess(); // Let onAuthStateChange handle the rest
            }
        } else { // Login mode
            const { error: signInError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (signInError) {
                setError(signInError.message);
            } else {
                 onAuthSuccess(); // Let onAuthStateChange handle the rest
            }
        }
        setIsLoading(false);
    };

    const switchMode = () => {
        setMode(prevMode => prevMode === 'login' ? 'signup' : 'login');
        setError('');
    };
    
    const inputClasses = "mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 dark:bg-slate-700 dark:border-slate-600 dark:text-gray-200";


    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 transition-opacity duration-300">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-md animate-fade-in-up relative">
                <button onClick={onClose} className="absolute top-4 end-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <XMarkIcon className="h-6 w-6" />
                </button>
                <div className="p-8">
                    <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-gray-200 mb-2">
                        {mode === 'login' ? t('welcomeBack') : t('createAccount')}
                    </h2>
                    <p className="text-center text-gray-500 dark:text-gray-400 mb-6">
                        {mode === 'login' ? t('signInToContinue') : t('joinToFindStay')}
                    </p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {mode === 'signup' && (
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}</label>
                                <input
                                    type="text"
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className={inputClasses}
                                    placeholder={t('fullNamePlaceholder')}
                                    required
                                />
                            </div>
                        )}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('emailAddress')}</label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={inputClasses}
                                placeholder={t('emailPlaceholder')}
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('password')}</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    id="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={`${inputClasses} pr-10`}
                                    placeholder="••••••••"
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 end-0 flex items-center px-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                </button>
                            </div>
                        </div>
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out disabled:bg-indigo-400"
                        >
                            {isLoading ? 'Processing...' : (mode === 'login' ? t('login') : t('signUp'))}
                        </button>
                    </form>
                    <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
                        {mode === 'login' ? t('dontHaveAccount') : t('alreadyHaveAccount')}
                        <button onClick={switchMode} className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 mx-1">
                            {mode === 'login' ? t('signUp') : t('login')}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;