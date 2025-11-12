import React, { useContext } from 'react';
import { Hotel, User } from '../types';
import { StarIcon, MapPinIcon, PencilIcon } from './icons';
import { LanguageContext } from '../locales';

interface HotelCardProps {
    hotel: Hotel;
    onSelect: (hotel: Hotel) => void;
    currentUser: User | null;
    onEdit: (hotel: Hotel) => void;
}

const HotelCard: React.FC<HotelCardProps> = ({ hotel, onSelect, currentUser, onEdit }) => {
    const { t } = useContext(LanguageContext);
    const placeholderImage = "https://via.placeholder.com/400x300.png?text=No+Image+Available";
    
    return (
        <div
            className="bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl group cursor-pointer"
            onClick={() => onSelect(hotel)}
            role="button"
            aria-label={`View details for ${hotel.name}`}
            tabIndex={0}
        >
            <div className="relative overflow-hidden">
                <img 
                    src={hotel.imageUrls && hotel.imageUrls.length > 0 ? hotel.imageUrls[0] : placeholderImage} 
                    alt={hotel.name} 
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105 bg-gray-200" 
                />
            </div>
            <div className="p-4">
                <div className="flex justify-between items-center gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                        <h3 className="text-md font-bold text-gray-800 dark:text-gray-200 truncate">{hotel.name}</h3>
                        {currentUser?.isAdmin && (
                            <button 
                                onClick={(e) => { e.stopPropagation(); onEdit(hotel); }}
                                className="text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex-shrink-0"
                                aria-label={`Edit ${hotel.name}`}
                            >
                                <PencilIcon className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                    <div className="flex-shrink-0 flex items-center bg-yellow-400 text-white px-2 py-0.5 rounded-full text-xs font-bold">
                        <StarIcon className="h-3 w-3 me-1" />
                        <span>{hotel.rating.toFixed(1)}</span>
                    </div>
                </div>
                <div className="flex items-center text-gray-500 dark:text-gray-400 mt-2 text-sm">
                    <MapPinIcon className="h-4 w-4 me-1.5 flex-shrink-0 text-gray-400 dark:text-gray-500"/>
                    <span className="truncate">{hotel.location}</span>
                </div>
                <div className="mt-4 text-end">
                    <span className="text-xl font-bold text-gray-900 dark:text-gray-100">${hotel.pricePerNight}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">/{t('night')}</span>
                </div>
            </div>
        </div>
    );
}

export default HotelCard;