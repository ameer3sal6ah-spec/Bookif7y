import React, { useState, useMemo, useContext } from 'react';
import { Room, Hotel } from '../types';
import { XMarkIcon, CheckCircleIcon, UsersIcon, CalendarIcon } from './icons';
import { LanguageContext } from '../locales';

interface BookingModalProps {
    hotel: Hotel;
    room: Room;
    onClose: () => void;
    onConfirm: (bookingDetails: { 
        checkIn: string; 
        checkOut: string; 
        guests: number;
        guestName: string;
        nationalId: string;
        phoneNumber: string;
        country: string;
    }) => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ hotel, room, onClose, onConfirm }) => {
    const { t } = useContext(LanguageContext);
    const formatDate = (date: Date) => date.toISOString().split('T')[0];
    
    const getTodayString = () => formatDate(new Date());

    const getTomorrowString = () => {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        return formatDate(tomorrow);
    };

    const [checkInDate, setCheckInDate] = useState(getTodayString());
    const [checkOutDate, setCheckOutDate] = useState(getTomorrowString());
    const [guestName, setGuestName] = useState('');
    const [nationalId, setNationalId] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [country, setCountry] = useState('');
    const [error, setError] = useState('');
    
    const nights = useMemo(() => {
        if (checkInDate && checkOutDate) {
            const diffTime = new Date(checkOutDate).getTime() - new Date(checkInDate).getTime();
            if (diffTime <= 0) return 0;
            return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        }
        return 0;
    }, [checkInDate, checkOutDate]);


    const handleCheckInChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newCheckInDate = e.target.value;
        setCheckInDate(newCheckInDate);
        setError('');

        if (new Date(newCheckInDate) >= new Date(checkOutDate)) {
            const nextDay = new Date(newCheckInDate);
            nextDay.setDate(nextDay.getDate() + 1);
            setCheckOutDate(formatDate(nextDay));
        }
    };

    const getMinCheckoutDate = () => {
        const minDate = new Date(checkInDate);
        minDate.setDate(minDate.getDate() + 1);
        return formatDate(minDate);
    };

    const handleConfirm = () => {
        if (!guestName || !nationalId || !phoneNumber || !country) {
            setError(t('errorFillAllGuestDetails'));
            return;
        }
        if (!checkInDate || !checkOutDate) {
            setError(t('errorSelectDates'));
            return;
        }
        if (new Date(checkOutDate) <= new Date(checkInDate)) {
            setError(t('errorCheckoutAfterCheckin'));
            return;
        }
        setError('');
        onConfirm({
            checkIn: checkInDate,
            checkOut: checkOutDate,
            guests: room.capacity,
            guestName,
            nationalId,
            phoneNumber,
            country
        });
    };
    
    const inputClasses = "mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 dark:bg-slate-700 dark:border-slate-600 dark:text-gray-200";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4 transition-opacity duration-300">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg animate-fade-in-up">
                <div className="p-6 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{t('confirmBookingTitle')}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>
                <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300">{hotel.name}</h3>
                        <p className="text-md text-gray-600 dark:text-gray-400">{room.type}</p>
                    </div>
                    
                    <div className="space-y-4">
                        <h4 className="text-md font-semibold text-gray-600 dark:text-gray-300 border-b dark:border-slate-600 pb-2">{t('guestInfo')}</h4>
                         <div>
                            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}</label>
                            <input type="text" id="fullName" value={guestName} onChange={(e) => setGuestName(e.target.value)} className={inputClasses}/>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="nationalId" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('nationalId')}</label>
                                <input type="text" id="nationalId" value={nationalId} onChange={(e) => setNationalId(e.target.value)} className={inputClasses}/>
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('phoneNumber')}</label>
                                <input type="tel" id="phone" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className={inputClasses}/>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="country" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('country')}</label>
                            <input type="text" id="country" value={country} onChange={(e) => setCountry(e.target.value)} className={inputClasses}/>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-gray-50 dark:bg-slate-700 p-4 rounded-md">
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <CalendarIcon className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t('checkIn')}</p>
                                <input 
                                    type="date" 
                                    min={getTodayString()}
                                    className="text-sm text-gray-900 dark:text-gray-200 bg-transparent border-none p-0 focus:ring-0" 
                                    value={checkInDate}
                                    onChange={handleCheckInChange}
                                    style={{ colorScheme: 'dark' }}
                                />
                            </div>
                        </div>
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <CalendarIcon className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t('checkOut')}</p>
                                <input 
                                    type="date" 
                                    min={getMinCheckoutDate()} 
                                    className="text-sm text-gray-900 dark:text-gray-200 bg-transparent border-none p-0 focus:ring-0" 
                                    value={checkOutDate}
                                    onChange={(e) => { setCheckOutDate(e.target.value); setError(''); }}
                                     style={{ colorScheme: 'dark' }}
                                />
                            </div>
                        </div>
                        <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <UsersIcon className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t('guests')}</p>
                                <p className="text-sm text-gray-900 dark:text-gray-200">{room.capacity} {t('adults')}</p>
                            </div>
                        </div>
                         <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <CalendarIcon className="h-5 w-5 text-indigo-500 dark:text-indigo-400" />
                            <div>
                                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t('totalStay')}</p>
                                <p className="text-sm text-gray-900 dark:text-gray-200">{nights} {nights === 1 ? t('night') : t('nights')}</p>
                            </div>
                        </div>
                    </div>
                    
                    {error && (
                        <div className="bg-red-100 border-s-4 border-red-500 text-red-700 p-3 rounded-md text-sm" role="alert">
                           <p>{error}</p>
                        </div>
                    )}

                    <div className="text-end">
                        <p className="text-xl font-bold text-gray-800 dark:text-gray-200">${room.price} <span className="text-sm font-normal text-gray-500 dark:text-gray-400">/ {t('night')}</span></p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{t('taxesAndFees')}</p>
                    </div>
                </div>

                <div className="px-6 py-4 bg-gray-50 dark:bg-slate-900 rounded-b-lg">
                    <button 
                        onClick={handleConfirm}
                        className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out flex items-center justify-center space-x-2 rtl:space-x-reverse"
                    >
                        <CheckCircleIcon className="h-5 w-5" />
                        <span>{t('confirmAndBook')}</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookingModal;