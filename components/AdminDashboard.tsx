import React, { useContext } from 'react';
import { Booking } from '../types';
import { UsersIcon, CurrencyDollarIcon, CheckCircleIcon, PlusCircleIcon, UserGroupIcon } from './icons';
import { LanguageContext } from '../locales';

interface AdminDashboardProps {
    allBookings: Booking[];
    onNavigateHome: () => void;
    onAddHotelClick: () => void;
    onManageTeamClick: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ allBookings, onNavigateHome, onAddHotelClick, onManageTeamClick }) => {
    const { t } = useContext(LanguageContext);
    const totalBookings = allBookings.length;
    const totalRevenue = allBookings.reduce((sum, booking) => sum + booking.totalPrice, 0);
    const totalGuests = allBookings.reduce((sum, booking) => sum + booking.guests, 0);

    const StatCard = ({ icon, label, value }: { icon: React.ReactNode, label: string, value: string | number }) => (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md flex items-center space-x-4 rtl:space-x-reverse">
            <div className="bg-indigo-100 dark:bg-slate-700 p-3 rounded-full">{icon}</div>
            <div>
                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{label}</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-gray-200">{value}</p>
            </div>
        </div>
    );

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8 flex-wrap gap-4">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">{t('adminDashboardTitle')}</h1>
                 <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <button onClick={onManageTeamClick} className="bg-gray-600 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-700 transition flex items-center">
                        <UserGroupIcon className="h-5 w-5 me-2" />
                        <span>{t('manageTeam')}</span>
                    </button>
                    <button onClick={onAddHotelClick} className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 transition flex items-center">
                        <PlusCircleIcon className="h-5 w-5 me-2" />
                        <span>{t('addNewHotel')}</span>
                    </button>
                    <button onClick={onNavigateHome} className="text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium">
                        &larr; {t('viewAllHotels')}
                    </button>
                </div>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard icon={<CheckCircleIcon className="h-6 w-6 text-indigo-600 dark:text-indigo-400"/>} label={t('totalBookings')} value={totalBookings} />
                <StatCard icon={<CurrencyDollarIcon className="h-6 w-6 text-green-600 dark:text-green-400"/>} label={t('totalRevenue')} value={`$${totalRevenue.toLocaleString()}`} />
                <StatCard icon={<UsersIcon className="h-6 w-6 text-blue-600 dark:text-blue-400"/>} label={t('totalGuests')} value={totalGuests} />
            </div>

            {/* Bookings Table */}
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
                <div className="p-6">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200">{t('allReservations')}</h2>
                </div>
                <div className="overflow-x-auto">
                    {totalBookings > 0 ? (
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                            <thead className="bg-gray-50 dark:bg-slate-700">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">{t('guest')}</th>
                                    <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">{t('hotel')}</th>
                                    <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">{t('dates')}</th>
                                    <th scope="col" className="px-6 py-3 text-start text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">{t('total')}</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
                                {allBookings.map((booking) => (
                                    <tr key={booking.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900 dark:text-gray-200">{booking.guestName}</div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400">{booking.phoneNumber}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm text-gray-900 dark:text-gray-200">{booking.hotel.name}</div>
                                            <div className="text-sm text-gray-500 dark:text-gray-400">{booking.room.type}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                            {new Date(booking.checkInDate).toLocaleDateString()} - {new Date(booking.checkOutDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">
                                            ${booking.totalPrice.toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                         <p className="text-center text-gray-500 dark:text-gray-400 py-12">{t('noReservationsYet')}</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;