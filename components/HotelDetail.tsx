import React, { useState, useContext, useEffect, useRef } from 'react';
import { Hotel, Room, User } from '../types';
import { StarIcon, MapPinIcon, UsersIcon, ChevronLeftIcon, ChevronRightIcon } from './icons';
import { LanguageContext } from '../locales';

interface HotelDetailProps {
    hotel: Hotel;
    onBack: () => void;
    onBook: (room: Room) => void;
    currentUser: User | null;
}

const HotelDetail: React.FC<HotelDetailProps> = ({ hotel, onBack, onBook, currentUser }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const { t } = useContext(LanguageContext);
    const isAdmin = currentUser?.isAdmin || false;
    const timeoutRef = useRef<number | null>(null);
    const placeholderImage = "https://via.placeholder.com/1600x400.png?text=No+Image+Available";


    const resetTimeout = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
    };

    useEffect(() => {
        resetTimeout();
        if (hotel.imageUrls && hotel.imageUrls.length > 1) {
            timeoutRef.current = window.setTimeout(
                () => setCurrentImageIndex((prevIndex) => (prevIndex + 1) % hotel.imageUrls.length),
                5000 // Change image every 5 seconds
            );
        }
        return () => {
            resetTimeout();
        };
    }, [currentImageIndex, hotel.imageUrls]);

    const nextImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (hotel.imageUrls && hotel.imageUrls.length > 0) {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % hotel.imageUrls.length);
        }
    };

    const prevImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (hotel.imageUrls && hotel.imageUrls.length > 0) {
            setCurrentImageIndex((prevIndex) => (prevIndex - 1 + hotel.imageUrls.length) % hotel.imageUrls.length);
        }
    };
    
    const selectImage = (index: number) => {
        setCurrentImageIndex(index);
    };

    const hasImages = hotel.imageUrls && hotel.imageUrls.length > 0;

    return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl overflow-hidden animate-fade-in">
        <div className="relative">
            <img 
                key={currentImageIndex}
                src={hasImages ? hotel.imageUrls[currentImageIndex] : placeholderImage} 
                alt={hotel.name} 
                className="w-full h-64 md:h-96 object-cover animate-fadeIn bg-gray-200"
            />
            <button onClick={onBack} className="absolute top-4 start-4 bg-white bg-opacity-70 dark:bg-slate-700 dark:bg-opacity-70 rounded-full p-2 text-gray-800 dark:text-gray-200 hover:bg-opacity-100 dark:hover:bg-opacity-100 transition z-10" aria-label="Go back to hotel list">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            
            {hasImages && hotel.imageUrls.length > 1 && (
                <>
                    <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 text-white rounded-full p-2 hover:bg-opacity-60 transition z-10" aria-label="Previous image">
                        <ChevronLeftIcon className="h-6 w-6"/>
                    </button>
                     <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black bg-opacity-40 text-white rounded-full p-2 hover:bg-opacity-60 transition z-10" aria-label="Next image">
                        <ChevronRightIcon className="h-6 w-6"/>
                    </button>
                </>
            )}
        </div>
        
        {hasImages && hotel.imageUrls.length > 1 && (
            <div className="p-2 bg-gray-100 dark:bg-slate-900">
                 <div className="flex space-x-2 rtl:space-x-reverse overflow-x-auto">
                    {hotel.imageUrls.map((url, index) => (
                        <button key={index} onClick={() => selectImage(index)} className={`flex-shrink-0 rounded-md overflow-hidden h-20 w-28 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-slate-900 ${currentImageIndex === index ? 'ring-2 ring-indigo-500' : ''}`}>
                            <img src={url} alt={`View ${index + 1}`} className="h-full w-full object-cover"/>
                        </button>
                    ))}
                </div>
            </div>
        )}

        <div className="p-6 md:p-8">
            <div className="md:flex justify-between items-start">
                <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-gray-100">{hotel.name}</h1>
                    <div className="flex items-center text-gray-600 dark:text-gray-400 mt-2">
                        <MapPinIcon className="h-5 w-5 me-2 text-gray-400"/>
                        <span>{hotel.location}</span>
                    </div>
                </div>
                <div className="flex items-center mt-4 md:mt-0 bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-lg font-bold flex-shrink-0">
                    <StarIcon className="h-5 w-5 me-1 text-yellow-500" />
                    <span>{hotel.rating.toFixed(1)}</span>
                </div>
            </div>
            
            <p className="mt-6 text-gray-700 dark:text-gray-300 leading-relaxed">{hotel.description}</p>
            
            <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">{t('amenities')}</h3>
                <div className="flex flex-wrap gap-2 mt-4">
                    {hotel.amenities.map(amenity => (
                        <span key={amenity} className="bg-indigo-100 text-indigo-800 text-sm font-medium px-3 py-1 rounded-full dark:bg-indigo-900 dark:text-indigo-300">{amenity}</span>
                    ))}
                </div>
            </div>
            
            <div className="mt-8">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">{t('availableRooms')}</h3>
                <div className="mt-4 space-y-4">
                    {hotel.rooms.map(room => {
                        const isAvailable = room.availability;
                        return (
                            <div 
                                key={room.id} 
                                className={`border rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center transition duration-200 
                                ${isAvailable 
                                    ? 'border-gray-200 dark:border-slate-700 hover:shadow-md bg-white dark:bg-slate-800' 
                                    : 'border-gray-200 dark:border-slate-700 bg-gray-50 dark:bg-slate-800/50 opacity-70'
                                }`}
                            >
                               <div>
                                    <h4 className={`font-bold text-lg ${isAvailable ? 'text-gray-800 dark:text-gray-200' : 'text-gray-500 dark:text-gray-400'}`}>{room.type}</h4>
                                    <div className={`flex items-center mt-1 ${isAvailable ? 'text-gray-600 dark:text-gray-400' : 'text-gray-400 dark:text-gray-500'}`}>
                                        <UsersIcon className="h-4 w-4 me-2"/>
                                        <span>{t('upToGuests', { count: room.capacity })}</span>
                                    </div>
                                    {room.description && (
                                        <p className={`mt-2 text-sm ${isAvailable ? 'text-gray-500 dark:text-gray-300' : 'text-gray-400 dark:text-gray-500'}`}>
                                            {room.description}
                                        </p>
                                    )}
                               </div>
                               <div className="mt-4 sm:mt-0 sm:text-end">
                                    <p className={`text-xl font-bold ${isAvailable ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-gray-500'}`}>${room.price}/{t('night')}</p>
                                    {isAvailable && !isAdmin && (
                                        <button 
                                            onClick={() => onBook(room)} 
                                            className="mt-2 bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 transform hover:scale-105 transition-all duration-200"
                                        >
                                            {t('bookNow')}
                                        </button>
                                    )}
                                    {!isAvailable && (
                                        <span className="mt-2 inline-block bg-red-100 text-red-700 font-semibold py-2 px-4 rounded-md cursor-not-allowed">
                                            {t('unavailable')}
                                        </span>
                                    )}
                               </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    </div>
    );
};

export default HotelDetail;