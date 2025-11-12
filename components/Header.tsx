import React, { useState, useContext } from 'react';
import { UserCircleIcon, ArrowLeftOnRectangleIcon, ChartBarIcon, SunIcon, MoonIcon, LanguageIcon } from './icons';
import { User } from '../types';
import { ThemeContext } from '../App';
import { LanguageContext } from '../locales';

interface HeaderProps {
    currentUser: User | null;
    onLoginClick: () => void;
    onSignUpClick: () => void;
    onLogout: () => void;
    onNavigateHome: () => void;
    onMyBookingsClick: () => void;
    onProfileClick: () => void;
    onAdminDashboardClick: () => void;
    onDealsClick: () => void;
    view: string;
}

const Header: React.FC<HeaderProps> = ({ 
    currentUser, 
    onLoginClick, 
    onSignUpClick, 
    onLogout, 
    onNavigateHome,
    onMyBookingsClick,
    onProfileClick,
    onAdminDashboardClick,
    onDealsClick,
    view
}) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { theme, toggleTheme } = useContext(ThemeContext);
    const { language, toggleLanguage, t } = useContext(LanguageContext);
    
    const isLoggedIn = !!currentUser;
    const isAdmin = currentUser?.isAdmin || false;
    const isAdminDashboard = view === 'adminDashboard';

    return (
        <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse cursor-pointer" onClick={onNavigateHome}>
                         <svg className="h-8 w-auto text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h6M9 12h6m-6 5.25h6M5.25 6h.008v.008H5.25V6zm.75 0h.008v.008H6V6zm.75 0h.008v.008H6.75V6zm.75 0h.008v.008H7.5V6zm.75 0h.008v.008H8.25V6zm.75 0h.008v.008H9V6zm.75 0h.008v.008H9.75V6zm.75 0h.008v.008H10.5V6zm.75 0h.008v.008H11.25V6zm.75 0h.008v.008H12V6zm.75 0h.008v.008H12.75V6zm.75 0h.008v.008H13.5V6zm.75 0h.008v.008H14.25V6zm.75 0h.008v.008H15V6zm.75 0h.008v.008H15.75V6zm.75 0h.008v.008H16.5V6zm.75 0h.008v.008H17.25V6zm.75 0h.008v.008H18V6zm-12.75 6h.008v.008H5.25V12zm.75 0h.008v.008H6V12zm.75 0h.008v.008H6.75V12zm.75 0h.008v.008H7.5V12zm.75 0h.008v.008H8.25V12zm.75 0h.008v.008H9V12zm.75 0h.008v.008H9.75V12zm.75 0h.008v.008H10.5V12zm.75 0h.008v.008H11.25V12zm.75 0h.008v.008H12V12zm.75 0h.008v.008H12.75V12zm.75 0h.008v.008H13.5V12zm.75 0h.008v.008H14.25V12zm.75 0h.008v.008H15V12zm.75 0h.008v.008H15.75V12zm.75 0h.008v.008H16.5V12zm.75 0h.008v.008H17.25V12zm.75 0h.008v.008H18V12zm-12.75 6h.008v.008H5.25V18zm.75 0h.008v.008H6V18zm.75 0h.008v.008H6.75V18zm.75 0h.008v.008H7.5V18zm.75 0h.008v.008H8.25V18zm.75 0h.008v.008H9V18zm.75 0h.008v.008H9.75V18zm.75 0h.008v.008H10.5V18zm.75 0h.008v.008H11.25V18zm.75 0h.008v.008H12V18zm.75 0h.008v.008H12.75V18zm.75 0h.008v.008H13.5V18zm.75 0h.008v.008H14.25V18zm.75 0h.008v.008H15V18zm.75 0h.008v.008H15.75V18zm.75 0h.008v.008H16.5V18zm.75 0h.008v.008H17.25V18zm.75 0h.008v.008H18V18z"/>
                        </svg>
                        <span className="text-2xl font-bold text-gray-800 dark:text-gray-200 tracking-wide">Bookify</span>
                    </div>
                    <nav className="hidden md:flex items-center space-x-6 rtl:space-x-reverse">
                        <button onClick={onNavigateHome} className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition duration-150 ease-in-out font-medium">{t('home')}</button>
                        {!(isAdmin && isAdminDashboard) && <button onClick={onDealsClick} className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition duration-150 ease-in-out font-medium">{t('deals')}</button>}
                        {isLoggedIn && !isAdmin && <button onClick={onMyBookingsClick} className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition duration-150 ease-in-out font-medium">{t('myBookings')}</button>}
                        {isAdmin && <button onClick={onAdminDashboardClick} className="flex items-center text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition duration-150 ease-in-out font-medium"><ChartBarIcon className="h-5 w-5 me-1"/>{t('dashboard')}</button>}
                    </nav>
                    <div className="flex items-center space-x-2 rtl:space-x-reverse">
                         <button onClick={toggleLanguage} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700">
                            <LanguageIcon className="h-6 w-6" />
                        </button>
                         <button onClick={toggleTheme} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700">
                            {theme === 'light' ? <MoonIcon className="h-6 w-6" /> : <SunIcon className="h-6 w-6" />}
                        </button>

                        {isLoggedIn ? (
                            <div className="relative">
                                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="flex items-center text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none">
                                    <UserCircleIcon className="h-8 w-8" />
                                </button>
                                {isMenuOpen && (
                                    <div className="absolute end-0 mt-2 w-48 bg-white dark:bg-slate-700 rounded-md shadow-lg py-1 z-50 ring-1 ring-black ring-opacity-5 dark:ring-slate-600">
                                        <button onClick={() => { onProfileClick(); setIsMenuOpen(false); }} className="block w-full text-start px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-600">{t('profile')}</button>
                                        <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className="flex items-center w-full text-start px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-slate-600">
                                            <ArrowLeftOnRectangleIcon className="h-5 w-5 me-2" />
                                            {t('logout')}
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <button onClick={onLoginClick} className="hidden md:block text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition">{t('login')}</button>
                                <button onClick={onSignUpClick} className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 transition">{t('signUp')}</button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;