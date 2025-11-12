import React, { useContext } from 'react';
import { Hotel, User } from '../types';
import HotelList from './HotelList';
import { LanguageContext } from '../locales';

interface DealsProps {
    hotels: Hotel[];
    onSelectHotel: (hotel: Hotel) => void;
    onNavigateHome: () => void;
    currentUser: User | null;
    onEditHotel: (hotel: Hotel) => void;
}

const Deals: React.FC<DealsProps> = ({ hotels, onSelectHotel, onNavigateHome, currentUser, onEditHotel }) => {
    const { t } = useContext(LanguageContext);
    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">{t('dealsTitle')}</h1>
                <button onClick={onNavigateHome} className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium">
                    &larr; {t('backToAllHotels')}
                </button>
            </div>
            <HotelList hotels={hotels} onSelectHotel={onSelectHotel} currentUser={currentUser} onEditHotel={onEditHotel} />
        </div>
    );
};

export default Deals;