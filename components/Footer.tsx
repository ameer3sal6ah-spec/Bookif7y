
import React, { useContext } from 'react';
import { LanguageContext } from '../locales';

interface FooterProps {
    onNavigateAboutUs: () => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigateAboutUs }) => {
    const { t } = useContext(LanguageContext);
    return (
        <footer className="bg-white dark:bg-slate-800 mt-12 border-t dark:border-slate-700">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-500 dark:text-gray-400 text-center md:text-start">&copy; {new Date().getFullYear()} Bookify. {t('footerRights')}</p>
                    <div className="flex space-x-6 rtl:space-x-reverse mt-4 md:mt-0">
                        <a href="#" onClick={(e) => { e.preventDefault(); onNavigateAboutUs(); }} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">{t('aboutUs')}</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); onNavigateAboutUs(); }} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">{t('termsOfService')}</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); onNavigateAboutUs(); }} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">{t('privacyPolicy')}</a>
                        <a href="#" onClick={(e) => { e.preventDefault(); onNavigateAboutUs(); }} className="text-gray-500 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition">{t('contactUs')}</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;