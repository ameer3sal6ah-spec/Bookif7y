import React, { useState, useCallback, useEffect, useContext } from 'react';
import { Hotel, Room } from '../types';
import { XMarkIcon, PlusCircleIcon, PhotoIcon } from './icons';
import { LanguageContext } from '../locales';

interface EditHotelModalProps {
    hotel: Hotel;
    onClose: () => void;
    onUpdateHotel: (hotelData: Hotel, newImageFiles: File[]) => void;
}

const EditHotelModal: React.FC<EditHotelModalProps> = ({ hotel, onClose, onUpdateHotel }) => {
    const { t } = useContext(LanguageContext);
    const [formData, setFormData] = useState<Hotel>({ ...hotel });
    const [amenities, setAmenities] = useState(hotel.amenities.join(', '));
    const [rooms, setRooms] = useState<Room[]>(hotel.rooms);
    const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>(hotel.imageUrls);
    const [error, setError] = useState('');

    useEffect(() => {
        setFormData({ ...hotel });
        setAmenities(hotel.amenities.join(', '));
        setRooms(hotel.rooms);
        setImagePreviews(hotel.imageUrls);
        setNewImageFiles([]);
    }, [hotel]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFiles = (files: FileList | null) => {
        if (files) {
            const imageFilesArray = Array.from(files).filter(f => f.type.startsWith('image/'));
            setNewImageFiles(prev => [...prev, ...imageFilesArray]);
            
            imageFilesArray.forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setImagePreviews(prev => [...prev, reader.result as string]);
                };
                reader.readAsDataURL(file);
            });
        }
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        handleFiles(e.target.files);
    };

    const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
        handleFiles(event.dataTransfer.files);
    }, []);

    const removeImage = (index: number, imageUrl: string) => {
        const urlIndexInOriginal = formData.imageUrls.indexOf(imageUrl);
        if (urlIndexInOriginal > -1) {
            // It's an existing image, remove from formData
            setFormData(prev => ({...prev, imageUrls: prev.imageUrls.filter(url => url !== imageUrl)}));
        } else {
            // It's a new preview, find its corresponding file and remove it
            const fileIndexToRemove = index - formData.imageUrls.length;
            setNewImageFiles(prev => prev.filter((_, i) => i !== fileIndexToRemove));
        }
        setImagePreviews(prev => prev.filter((_, i) => i !== index));
    };


    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };

    const handleAddRoom = () => {
        setRooms([...rooms, { id: Date.now(), type: '', price: 100, capacity: 2, availability: true, description: '' }]);
    };
    
    const handleRoomChange = (index: number, field: keyof Room, value: string | number | boolean) => {
        const newRooms = [...rooms];
        (newRooms[index] as any)[field] = value;
        setRooms(newRooms);
    };

    const handleRemoveRoom = (index: number) => {
        if (rooms.length > 1) {
            setRooms(rooms.filter((_, i) => i !== index));
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!formData.name || !formData.location || !formData.description || imagePreviews.length === 0) {
            setError(t('errorFillHotelFieldsAndUploadImage'));
            return;
        }
        if (rooms.some(r => !r.type || r.price <= 0 || r.capacity <= 0)) {
            setError(t('errorFillRoomFields'));
            return;
        }

        const updatedHotel: Hotel = {
            ...formData,
            rating: Number(formData.rating),
            pricePerNight: Number(formData.pricePerNight),
            amenities: amenities.split(',').map(a => a.trim()),
            rooms: rooms,
        };
        onUpdateHotel(updatedHotel, newImageFiles);
    };

    const inputClasses = "block w-full px-3 py-2 bg-slate-800 text-gray-200 border border-slate-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 placeholder-slate-400";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 transition-opacity duration-300">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-4xl animate-fade-in-up max-h-[90vh] flex flex-col">
                <div className="p-6 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{t('editHotelDetails')}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto">
                    <div className="p-6 space-y-6">
                        {error && (
                            <div className="bg-red-100 border-s-4 border-red-500 text-red-700 p-3 rounded-md text-sm" role="alert">
                            <p>{error}</p>
                            </div>
                        )}
                        
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('hotelImages')}</label>
                            <div 
                                className="mt-1 flex justify-center px-6 py-5 border-2 border-gray-300 dark:border-slate-600 border-dashed rounded-md"
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                            >
                                <div className="space-y-1 text-center">
                                    <PhotoIcon className="mx-auto h-12 w-12 text-gray-400"/>
                                    <div className="flex text-sm text-gray-600 dark:text-gray-400">
                                        <label htmlFor="file-upload-edit" className="relative cursor-pointer bg-white dark:bg-slate-800 rounded-md font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 focus-within:outline-none">
                                            <span>{t('uploadFiles')}</span>
                                            <input id="file-upload-edit" name="file-upload-edit" type="file" className="sr-only" accept="image/*" multiple onChange={handleImageChange} />
                                        </label>
                                        <p className="ps-1">{t('orDragAndDrop')}</p>
                                    </div>
                                </div>
                            </div>
                             {imagePreviews.length > 0 && (
                                <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                                    {imagePreviews.map((src, index) => (
                                        <div key={index} className="relative group">
                                            <img src={src} alt={`Preview ${index + 1}`} className="h-24 w-full object-cover rounded-md"/>
                                            <button type="button" onClick={() => removeImage(index, src)} className="absolute top-0 right-0 m-1 bg-red-600 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <XMarkIcon className="h-4 w-4"/>
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('hotelName')}</label>
                                <input name="name" type="text" value={formData.name} onChange={handleInputChange} className={inputClasses}/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('location')}</label>
                                <input name="location" type="text" value={formData.location} onChange={handleInputChange} className={inputClasses}/>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('description')}</label>
                            <textarea name="description" value={formData.description} onChange={handleInputChange} rows={3} className={`${inputClasses} min-h-[80px]`}></textarea>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('ratingLabel')}</label>
                                <input name="rating" type="number" step="0.1" min="1" max="5" value={formData.rating} onChange={handleInputChange} className={inputClasses}/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('startingPriceLabel')}</label>
                                <input name="pricePerNight" type="number" value={formData.pricePerNight} onChange={handleInputChange} className={inputClasses}/>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('amenitiesLabel')}</label>
                            <input type="text" value={amenities} onChange={e => setAmenities(e.target.value)} className={inputClasses}/>
                        </div>

                        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 border-t dark:border-slate-600 pt-6">{t('rooms')}</h3>
                        <div className="space-y-4">
                            {rooms.map((room, index) => (
                                <div key={room.id} className="bg-gray-50 dark:bg-slate-700/50 p-4 rounded-lg space-y-3 border border-gray-200 dark:border-slate-600">
                                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
                                        <div className="sm:col-span-2">
                                            <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">{t('roomType')}</label>
                                            <input type="text" value={room.type} onChange={e => handleRoomChange(index, 'type', e.target.value)} className={inputClasses}/>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">{t('priceLabel')}</label>
                                            <input type="number" value={room.price} onChange={e => handleRoomChange(index, 'price', Number(e.target.value))} className={inputClasses}/>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">{t('capacity')}</label>
                                            <input type="number" value={room.capacity} onChange={e => handleRoomChange(index, 'capacity', Number(e.target.value))} className={inputClasses}/>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <label className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                                            <input type="checkbox" checked={room.availability} onChange={e => handleRoomChange(index, 'availability', e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"/>
                                            <span className="ms-2">{t('available')}</span>
                                        </label>
                                        <button type="button" onClick={() => handleRemoveRoom(index)} className="text-red-500 hover:text-red-700 disabled:opacity-50" disabled={rooms.length <= 1}>
                                            <XMarkIcon className="h-5 w-5"/>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button type="button" onClick={handleAddRoom} className="flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300">
                            <PlusCircleIcon className="h-5 w-5 me-1" />
                            {t('addAnotherRoom')}
                        </button>
                    </div>
                    <div className="px-6 py-4 bg-gray-50 dark:bg-slate-900 rounded-b-lg mt-auto flex-shrink-0">
                        <button 
                            type="submit"
                            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition"
                        >
                            {t('saveChanges')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditHotelModal;