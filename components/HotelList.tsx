import React from 'react';
import { Hotel, User } from '../types';
import HotelCard from './HotelCard';

interface HotelListProps {
    hotels: Hotel[];
    onSelectHotel: (hotel: Hotel) => void;
    currentUser: User | null;
    onEditHotel: (hotel: Hotel) => void;
}

const HotelList: React.FC<HotelListProps> = ({ hotels, onSelectHotel, currentUser, onEditHotel }) => {
    if (hotels.length === 0) {
        return (
            <div className="text-center py-16">
                <h2 className="text-2xl font-bold text-gray-700">No Hotels Found</h2>
                <p className="text-gray-500 mt-2">Try adjusting your search filters to find the perfect stay.</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {hotels.map(hotel => (
                <HotelCard 
                    key={hotel.id} 
                    hotel={hotel} 
                    onSelect={onSelectHotel}
                    currentUser={currentUser}
                    onEdit={onEditHotel} 
                />
            ))}
        </div>
    );
}

export default HotelList;