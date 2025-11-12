import React, { useState, useCallback, useContext } from 'react';
import { Hotel, Room } from '../types';
import { XMarkIcon, PlusCircleIcon, PhotoIcon, SparklesIcon } from './icons';
import { generateRoomDescription } from '../services/geminiService';
import { LanguageContext } from '../locales';


interface AddHotelModalProps {
    onClose: () => void;
    onAddHotel: (hotelData: Omit<Hotel, 'id' | 'imageUrls'> & { imageFiles: File[] }) => void;
}

const AddHotelModal: React.FC<AddHotelModalProps> = ({ onClose, onAddHotel }) => {
    const { t } = useContext(LanguageContext);
    const [name, setName] = useState('');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');
    const [rating, setRating] = useState(4.5);
    const [pricePerNight, setPricePerNight] = useState(150);
    const [imageFiles, setImageFiles] = useState<File[]>([]);
    const [imagePreviews, setImagePreviews] = useState<string[]>([]);
    const [amenities, setAmenities] = useState('WiFi, Pool, Gym');
    const [rooms, setRooms] = useState<Omit<Room, 'id' | 'availability'>[]>([
        { type: 'Standard Room', price: 150, capacity: 2, description: '' },
    ]);
    const [error, setError] = useState('');
    const [generatingDescriptionIndex, setGeneratingDescriptionIndex] = useState<number | null>(null);

    const handleFiles = (files: FileList | null) => {
        if (files) {
            const imageFilesArray = Array.from(files).filter(f => f.type.startsWith('image/'));
            setImageFiles(prev => [...prev, ...imageFilesArray]);
            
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

    const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
        event.preventDefault();
        event.stopPropagation();
    };
    
    const removeImage = (index: number) => {
        setImageFiles(prev => prev.filter((_, i) => i !== index));
        setImagePreviews(prev => prev.filter((_, i) => i !== index));
    };

    const handleAddRoom = () => {
        setRooms([...rooms, { type: '', price: 100, capacity: 2, description: '' }]);
    };
    
    const handleRoomChange = (index: number, field: keyof Omit<Room, 'id' | 'availability'>, value: string | number) => {
        const newRooms = [...rooms];
        (newRooms[index] as any)[field] = value;
        setRooms(newRooms);
    };

    const handleRemoveRoom = (index: number) => {
        if (rooms.length > 1) {
            setRooms(rooms.filter((_, i) => i !== index));
        }
    };

    const handleGenerateDescription = async (index: number) => {
        const room = rooms[index];
        if (!room.type || room.price <= 0) {
            setError(t('errorSetRoomTypeAndPrice'));
            return;
        }
        setGeneratingDescriptionIndex(index);
        setError('');
        try {
            const description = await generateRoomDescription(room.type, room.price, room.capacity);
            handleRoomChange(index, 'description', description);
        } catch (err) {
            console.error(err);
            setError(t('errorFailedToGenerateDescription'));
        } finally {
            setGeneratingDescriptionIndex(null);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (!name || !location || !description || imageFiles.length === 0) {
            setError(t('errorFillHotelFieldsAndUploadImage'));
            return;
        }
        if (rooms.some(r => !r.type || r.price <= 0 || r.capacity <= 0)) {
            setError(t('errorFillRoomFields'));
            return;
        }

        const newHotelData = {
            name,
            location,
            description,
            rating: Number(rating),
            pricePerNight: Number(pricePerNight),
            imageFiles,
            amenities: amenities.split(',').map(a => a.trim()),
            rooms: rooms.map((room, index) => ({
                ...room,
                id: Date.now() + index,
                availability: true,
            })),
        };
        onAddHotel(newHotelData);
    };
    
    const inputClasses = "block w-full px-3 py-2 bg-slate-800 text-gray-200 border border-slate-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 placeholder-slate-400";


    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 transition-opacity duration-300">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-4xl animate-fade-in-up max-h-[90vh] flex flex-col">
                <div className="p-6 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{t('addHotelDetails')}</h2>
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
                                className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-slate-600 border-dashed rounded-md"
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                            >
                                <div className="space-y-1 text-center">
                                    <PhotoIcon className="mx-auto h-12 w-12 text-gray-400"/>
                                    <div className="flex text-sm text-gray-600 dark:text-gray-400">
                                        <label htmlFor="file-upload-add" className="relative cursor-pointer bg-white dark:bg-slate-800 rounded-md font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500 dark:focus-within:ring-offset-slate-800">
                                            <span>{t('uploadFiles')}</span>
                                            <input id="file-upload-add" name="file-upload-add" type="file" className="sr-only" accept="image/*" multiple onChange={handleImageChange} />
                                        </label>
                                        <p className="ps-1">{t('orDragAndDrop')}</p>
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-500">PNG, JPG, GIF</p>
                                </div>
                            </div>
                             {imagePreviews.length > 0 && (
                                <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                                    {imagePreviews.map((src, index) => (
                                        <div key={index} className="relative group">
                                            <img src={src} alt={`Preview ${index + 1}`} className="h-24 w-full object-cover rounded-md"/>
                                            <button type="button" onClick={() => removeImage(index)} className="absolute top-0 right-0 m-1 bg-red-600 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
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
                                <input type="text" value={name} onChange={e => setName(e.target.value)} className={inputClasses}/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('location')}</label>
                                <input type="text" value={location} onChange={e => setLocation(e.target.value)} className={inputClasses}/>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('description')}</label>
                            <textarea value={description} onChange={e => setDescription(e.target.value)} rows={3} className={`${inputClasses} min-h-[80px]`}></textarea>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('ratingLabel')}</label>
                                <input type="number" step="0.1" min="1" max="5" value={rating} onChange={e => setRating(Number(e.target.value))} className={inputClasses}/>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('startingPriceLabel')}</label>
                                <input type="number" value={pricePerNight} onChange={e => setPricePerNight(Number(e.target.value))} className={inputClasses}/>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('amenitiesLabel')}</label>
                            <input type="text" value={amenities} onChange={e => setAmenities(e.target.value)} className={inputClasses}/>
                        </div>

                        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 border-t dark:border-slate-600 pt-6">{t('rooms')}</h3>
                        <div className="space-y-4">
                            {rooms.map((room, index) => (
                                <div key={index} className="bg-gray-50 dark:bg-slate-700/50 p-4 rounded-lg space-y-3 border border-gray-200 dark:border-slate-600">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">{t('roomType')}</label>
                                            <input type="text" placeholder={t('roomTypePlaceholder')} value={room.type} onChange={e => handleRoomChange(index, 'type', e.target.value)} className={inputClasses}/>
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
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">{t('descriptionAIPowered')}</label>
                                        <div className="flex items-center space-x-2 rtl:space-x-reverse mt-1">
                                            <textarea value={room.description} onChange={e => handleRoomChange(index, 'description', e.target.value)} rows={2} className={`${inputClasses} min-h-[60px]`} placeholder={t('descriptionPlaceholder')}></textarea>
                                            <button type="button" onClick={() => handleGenerateDescription(index)} disabled={generatingDescriptionIndex === index} className="p-2 bg-indigo-100 text-indigo-600 rounded-md hover:bg-indigo-200 disabled:opacity-50 disabled:cursor-wait self-start dark:bg-slate-600 dark:text-indigo-300 dark:hover:bg-slate-500">
                                                {generatingDescriptionIndex === index ? <div className="w-5 h-5 border-2 border-indigo-400 border-t-transparent rounded-full animate-spin"></div> : <SparklesIcon className="h-5 w-5"/>}
                                            </button>
                                             <button type="button" onClick={() => handleRemoveRoom(index)} className="text-red-500 hover:text-red-700 disabled:opacity-50 self-start p-2" disabled={rooms.length <= 1}>
                                                <XMarkIcon className="h-5 w-5"/>
                                            </button>
                                        </div>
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
                            {t('addHotelToSystem')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddHotelModal;