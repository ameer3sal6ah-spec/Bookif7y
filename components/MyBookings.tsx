import React, { useContext } from 'react';
import { Booking } from '../types';
import { CalendarIcon } from './icons';
import { LanguageContext } from '../locales';

interface MyBookingsProps {
    bookings: Booking[];
    onNavigateHome: () => void;
}

const MyBookings: React.FC<MyBookingsProps> = ({ bookings, onNavigateHome }) => {
    const { t } = useContext(LanguageContext);
    const placeholderImage = "https://via.placeholder.com/400x300.png?text=No+Image+Available";
    
    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">{t('myBookings')}</h1>
                <button onClick={onNavigateHome} className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium">
                    &larr; {t('backToHotels')}
                </button>
            </div>
            {bookings.length > 0 ? (
                <div className="space-y-6">
                    {bookings.map((booking) => (
                        <div key={booking.id} className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row">
                            <img 
                                src={booking.hotel.imageUrls && booking.hotel.imageUrls.length > 0 ? booking.hotel.imageUrls[0] : placeholderImage} 
                                alt={booking.hotel.name} 
                                className="w-full md:w-1/3 h-48 md:h-auto object-cover bg-gray-200" 
                            />
                            <div className="p-6 flex-grow">
                                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{booking.hotel.name}</h2>
                                <p className="text-gray-600 dark:text-gray-400">{booking.hotel.location}</p>
                                <p className="text-md font-semibold text-gray-700 dark:text-gray-300 mt-2">{booking.room.type}</p>
                                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                                        <CalendarIcon className="h-5 w-5 me-2 text-indigo-500" />
                                        <div>
                                            <strong>{t('checkIn')}:</strong> {new Date(booking.checkInDate).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <div className="flex items-center text-gray-600 dark:text-gray-400">
                                        <CalendarIcon className="h-5 w-5 me-2 text-indigo-500" />
                                        <div>
                                            <strong>{t('checkOut')}:</strong> {new Date(booking.checkOutDate).toLocaleDateString()}
                                        </div>
                                    </div>
                                    <div>
                                        <strong>{t('totalPrice')}:</strong> <span className="font-bold text-gray-800 dark:text-gray-200">${booking.totalPrice.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-gray-50 dark:bg-slate-800 rounded-lg">
                    <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300">{t('noBookingsYet')}</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">{t('noBookingsSubtitle')}</p>
                    <button onClick={onNavigateHome} className="mt-6 bg-indigo-600 text-white font-bold py-2 px-5 rounded-md hover:bg-indigo-700 transition">
                        {t('startBooking')}
                    </button>
                </div>
            )}
        </div>
    );
};

export default MyBookings;