import React, { useState, useContext } from 'react';
import { CalendarIcon, MapPinIcon, UsersIcon } from './icons';
import { LanguageContext } from '../locales';

interface SearchBarProps {
    onSearch: (filters: { destination: string; guests: number }) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
    const [destination, setDestination] = useState('');
    const [guests, setGuests] = useState(2);
    const today = new Date().toISOString().split('T')[0];
    const { t } = useContext(LanguageContext);

    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');

    const [checkInType, setCheckInType] = useState('text');
    const [checkOutType, setCheckOutType] = useState('text');

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch({ destination, guests: Number(guests) });
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 -mt-16 relative z-10 container mx-auto">
            <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-10 gap-x-4 gap-y-4 items-end">
                {/* Destination */}
                <div className="col-span-1 md:col-span-4 lg:col-span-3">
                    <label htmlFor="destination" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{t('destination')}</label>
                    <div className="relative">
                        <MapPinIcon className="h-5 w-5 text-slate-400 absolute top-1/2 start-3.5 transform -translate-y-1/2 pointer-events-none"/>
                        <input
                            type="text"
                            id="destination"
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            placeholder={t('destinationPlaceholder')}
                            className="w-full ps-11 pe-3 py-2.5 bg-slate-800 text-gray-200 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder-slate-400"
                        />
                    </div>
                </div>

                {/* Check-in */}
                <div className="col-span-1 md:col-span-2 lg:col-span-2">
                    <label htmlFor="checkin" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{t('checkIn')}</label>
                    <div className="relative">
                        <CalendarIcon className="h-5 w-5 text-slate-400 absolute top-1/2 start-3.5 transform -translate-y-1/2 pointer-events-none"/>
                        <input
                            type={checkInType}
                            id="checkin"
                            onFocus={() => setCheckInType('date')}
                            onBlur={(e) => !e.target.value && setCheckInType('text')}
                            onChange={(e) => setCheckIn(e.target.value)}
                            value={checkIn}
                            placeholder="mm/dd/yyyy"
                            min={today}
                            className="w-full ps-11 pe-3 py-2.5 bg-slate-800 text-gray-200 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder-slate-400"
                            style={{ colorScheme: 'dark' }}
                        />
                    </div>
                </div>

                {/* Check-out */}
                <div className="col-span-1 md:col-span-2 lg:col-span-2">
                    <label htmlFor="checkout" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{t('checkOut')}</label>
                    <div className="relative">
                        <CalendarIcon className="h-5 w-5 text-slate-400 absolute top-1/2 start-3.5 transform -translate-y-1/2 pointer-events-none"/>
                        <input
                            type={checkOutType}
                            id="checkout"
                            onFocus={() => setCheckOutType('date')}
                            onBlur={(e) => !e.target.value && setCheckOutType('text')}
                            onChange={(e) => setCheckOut(e.target.value)}
                            value={checkOut}
                            placeholder="mm/dd/yyyy"
                            min={checkIn || today}
                            className="w-full ps-11 pe-3 py-2.5 bg-slate-800 text-gray-200 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder-slate-400"
                            style={{ colorScheme: 'dark' }}
                        />
                    </div>
                </div>

                {/* Guests */}
                <div className="col-span-1 md:col-span-2 lg:col-span-1">
                    <label htmlFor="guests" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{t('guests')}</label>
                    <div className="relative">
                        <UsersIcon className="h-5 w-5 text-slate-400 absolute top-1/2 start-3.5 transform -translate-y-1/2 pointer-events-none"/>
                        <input
                            type="number"
                            id="guests"
                            value={guests}
                            onChange={(e) => setGuests(Number(e.target.value))}
                            min="1"
                            className="w-full ps-11 pe-3 py-2.5 bg-slate-800 text-gray-200 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 placeholder-slate-400"
                        />
                    </div>
                </div>
                
                {/* Search Button */}
                <div className="col-span-1 md:col-span-2 lg:col-span-2">
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white font-bold h-[46px] px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
                    >
                        {t('search')}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SearchBar;