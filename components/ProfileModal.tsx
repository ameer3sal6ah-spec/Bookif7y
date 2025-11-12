import React, { useState, useContext } from 'react';
import { User } from '../types';
import { XMarkIcon, UserCircleIcon, PencilSquareIcon, KeyIcon, EyeIcon, EyeSlashIcon } from './icons';
import { LanguageContext } from '../locales';

interface ProfileModalProps {
    user: User;
    onClose: () => void;
    onUpdateUser: (updatedData: Partial<User>) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ user, onClose, onUpdateUser }) => {
    const { t } = useContext(LanguageContext);
    const [mode, setMode] = useState<'view' | 'edit' | 'password'>('view');
    const [formData, setFormData] = useState({ name: user.name, email: user.email });
    const [passwordData, setPasswordData] = useState({ current: '', new: '', confirm: '' });
    const [message, setMessage] = useState<{ text: string, type: 'success' | 'error' } | null>(null);
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleProfileSave = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdateUser(formData);
        setMessage({ text: t('profileUpdatedSuccess'), type: 'success' });
        setMode('view');
        setTimeout(() => setMessage(null), 3000);
    };
    
    const handlePasswordSave = (e: React.FormEvent) => {
        e.preventDefault();
        if (passwordData.new !== passwordData.confirm) {
            setMessage({ text: t('errorPasswordsDoNotMatch'), type: 'error' });
            setTimeout(() => setMessage(null), 3000);
            return;
        }
        if (!passwordData.new) {
             setMessage({ text: t('errorPasswordCannotBeEmpty'), type: 'error' });
            setTimeout(() => setMessage(null), 3000);
            return;
        }
        setMessage({ text: t('passwordChangedSuccess'), type: 'success' });
        setPasswordData({ current: '', new: '', confirm: '' });
        setMode('view');
        setTimeout(() => setMessage(null), 3000);
    };

    const handleCancel = () => {
        setFormData({ name: user.name, email: user.email });
        setPasswordData({ current: '', new: '', confirm: '' });
        setMode('view');
        setMessage(null);
    };
    
    const inputClasses = "mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 dark:bg-slate-700 dark:border-slate-600 dark:text-gray-200";

    const renderContent = () => {
        switch (mode) {
            case 'edit':
                return (
                    <div className="p-8">
                        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-6">{t('editProfile')}</h2>
                        <form onSubmit={handleProfileSave} className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}</label>
                                <input id="name" type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClasses} />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('emailAddress')}</label>
                                <input id="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClasses} />
                            </div>
                            <div className="flex justify-end space-x-3 rtl:space-x-reverse pt-4">
                                <button type="button" onClick={handleCancel} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-md hover:bg-gray-300 dark:bg-slate-600 dark:text-gray-200 dark:hover:bg-slate-500 transition">{t('cancel')}</button>
                                <button type="submit" className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 transition">{t('saveChanges')}</button>
                            </div>
                        </form>
                    </div>
                );
            case 'password':
                return (
                    <div className="p-8">
                        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-6">{t('changePassword')}</h2>
                        <form onSubmit={handlePasswordSave} className="space-y-4">
                             <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('currentPassword')}</label>
                                <div className="relative">
                                    <input type={showCurrentPassword ? 'text' : 'password'} value={passwordData.current} onChange={(e) => setPasswordData(p => ({...p, current: e.target.value}))} className={`${inputClasses} pr-10`} placeholder="••••••••" />
                                    <button type="button" onClick={() => setShowCurrentPassword(!showCurrentPassword)} className="absolute inset-y-0 end-0 flex items-center px-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                        {showCurrentPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('newPassword')}</label>
                                <div className="relative">
                                    <input type={showNewPassword ? 'text' : 'password'} value={passwordData.new} onChange={(e) => setPasswordData(p => ({...p, new: e.target.value}))} className={`${inputClasses} pr-10`} placeholder="••••••••" />
                                     <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute inset-y-0 end-0 flex items-center px-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                        {showNewPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('confirmNewPassword')}</label>
                                <div className="relative">
                                    <input type={showConfirmPassword ? 'text' : 'password'} value={passwordData.confirm} onChange={(e) => setPasswordData(p => ({...p, confirm: e.target.value}))} className={`${inputClasses} pr-10`} placeholder="••••••••" />
                                    <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute inset-y-0 end-0 flex items-center px-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                                        {showConfirmPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
                                    </button>
                                </div>
                            </div>
                             <div className="flex justify-end space-x-3 rtl:space-x-reverse pt-4">
                                <button type="button" onClick={handleCancel} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-md hover:bg-gray-300 dark:bg-slate-600 dark:text-gray-200 dark:hover:bg-slate-500 transition">{t('cancel')}</button>
                                <button type="submit" className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-md hover:bg-indigo-700 transition">{t('updatePassword')}</button>
                            </div>
                        </form>
                    </div>
                );
            case 'view':
            default:
                return (
                    <div className="p-8 text-center">
                         <div className="inline-block p-4 bg-indigo-100 dark:bg-slate-700 rounded-full">
                            <UserCircleIcon className="h-20 w-20 text-indigo-500 dark:text-indigo-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mt-4">{user.name}</h2>
                        <p className="text-md text-gray-500 dark:text-gray-400 mt-1">{user.email}</p>
                        {user.isAdmin && (
                            <p className="mt-4 text-sm font-semibold bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300 rounded-full inline-block px-3 py-1">
                                {t('administrator')}
                            </p>
                        )}
                        <hr className="my-6 border-gray-200 dark:border-slate-600" />
                        <div className="space-y-3">
                            <button 
                                onClick={() => setMode('edit')}
                                className="w-full flex items-center text-start text-gray-700 dark:text-gray-200 bg-gray-50 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-600 p-3 rounded-lg transition-colors duration-200 ease-in-out">
                                <PencilSquareIcon className="h-5 w-5 text-indigo-600 dark:text-indigo-400"/>
                                <span className="ms-3 font-medium">{t('editProfile')}</span>
                            </button>
                            <button 
                                onClick={() => setMode('password')}
                                className="w-full flex items-center text-start text-gray-700 dark:text-gray-200 bg-gray-50 hover:bg-gray-200 dark:bg-slate-700 dark:hover:bg-slate-600 p-3 rounded-lg transition-colors duration-200 ease-in-out">
                                <KeyIcon className="h-5 w-5 text-indigo-600 dark:text-indigo-400"/>
                                <span className="ms-3 font-medium">{t('changePassword')}</span>
                            </button>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 transition-opacity duration-300">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-sm animate-fade-in-up relative">
                <button onClick={onClose} className="absolute top-4 end-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 z-10">
                    <XMarkIcon className="h-6 w-6" />
                </button>
                {message && (
                    <div className={`absolute top-0 left-0 right-0 p-2 text-center text-sm text-white ${message.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
                        {message.text}
                    </div>
                )}
                {renderContent()}
            </div>
        </div>
    );
};

export default ProfileModal;