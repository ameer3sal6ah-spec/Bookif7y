import React, { useState, useEffect, useContext } from 'react';
import { CheckCircleIcon } from './icons';
import { LanguageContext } from '../locales';

interface BookingConfirmationProps {
    onClose: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ onClose }) => {
    const [countdown, setCountdown] = useState(5);
    const { t } = useContext(LanguageContext);

    useEffect(() => {
        if (countdown <= 0) {
            onClose();
            return;
        }

        const timer = setInterval(() => {
            setCountdown(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [countdown, onClose]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-sm text-center p-8 animate-fade-in-up">
                <div className="relative w-16 h-16 mx-auto">
                     <CheckCircleIcon className="h-16 w-16 text-green-500 animate-checkmark-pop"/>
                </div>
                <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-4">{t('bookingConfirmedTitle')}</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">{t('bookingConfirmedSubtitle')}</p>
                <button 
                    onClick={onClose} 
                    className="mt-6 w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                    {t('viewMyBookings')} ({countdown}s)
                </button>
            </div>
        </div>
    );
};

export default BookingConfirmation;