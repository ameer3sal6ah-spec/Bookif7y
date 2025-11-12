import React, { useState, useContext, useMemo } from 'react';
import { TeamMember } from '../types';
import { XMarkIcon } from './icons';
import { LanguageContext } from '../locales';

interface ManageTeamModalProps {
    teamMembers: TeamMember[];
    onClose: () => void;
    onUpdateTeam: (updatedTeam: Partial<TeamMember>[], newImages: (File | null)[]) => void;
}

const ManageTeamModal: React.FC<ManageTeamModalProps> = ({ teamMembers, onClose, onUpdateTeam }) => {
    const { t } = useContext(LanguageContext);
    
    // Ensure there are always 6 members to edit, filling with placeholders if needed
    const initialMembers = useMemo(() => {
        const fullList: Partial<TeamMember>[] = [];
        const placeholderImage = "https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg";
        for (let i = 0; i < 6; i++) {
            if (teamMembers[i]) {
                fullList.push({ ...teamMembers[i] });
            } else {
                // For new members, don't include an 'id' so Supabase can generate it upon insertion.
                // Use a temporary key for React rendering.
                fullList.push({ name: '', universityId: '', imageUrl: placeholderImage, id: -1 * (i + 1) });
            }
        }
        return fullList;
    }, [teamMembers]);


    const [editedMembers, setEditedMembers] = useState<Partial<TeamMember>[]>(initialMembers);
    const [newImages, setNewImages] = useState<(File | null)[]>(Array(6).fill(null));
    
    const handleMemberChange = (index: number, field: 'name' | 'universityId', value: string) => {
        const newMembers = [...editedMembers];
        newMembers[index] = { ...newMembers[index], [field]: value };
        setEditedMembers(newMembers);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const newImagesArray = [...newImages];
            newImagesArray[index] = file;
            setNewImages(newImagesArray);

            const reader = new FileReader();
            reader.onloadend = () => {
                const newMembers = [...editedMembers];
                newMembers[index] = { ...newMembers[index], imageUrl: reader.result as string };
                setEditedMembers(newMembers);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Before submitting, remove the temporary negative IDs from new members
        const finalMembers = editedMembers.map(member => {
            if (member.id && member.id < 0) {
                const { id, ...rest } = member;
                return rest;
            }
            return member;
        });
        onUpdateTeam(finalMembers, newImages);
    };

    const inputClasses = "mt-1 block w-full px-3 py-2 bg-slate-800 text-gray-200 border border-slate-600 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 placeholder-slate-400";

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4 transition-opacity duration-300">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-4xl animate-fade-in-up max-h-[90vh] flex flex-col">
                <div className="p-6 border-b border-gray-200 dark:border-slate-700 flex justify-between items-center flex-shrink-0">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{t('manageTeamTitle')}</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{t('updateTeamMemberInfo')}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                        <XMarkIcon className="h-6 w-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="flex-grow overflow-y-auto">
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {editedMembers.map((member, index) => (
                            <div key={member.id || `new-${index}`} className="bg-gray-50 dark:bg-slate-700/50 p-4 rounded-lg space-y-4 border border-gray-200 dark:border-slate-600">
                                <div className="flex items-center space-x-4 rtl:space-x-reverse">
                                    <img src={member.imageUrl} alt={member.name} className="h-20 w-20 rounded-full object-cover border-2 border-indigo-200 dark:border-indigo-600" />
                                    <div>
                                        <label htmlFor={`file-upload-member-${index}`} className="cursor-pointer text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-500">
                                            <span>{t('uploadFiles')}</span>
                                            <input id={`file-upload-member-${index}`} name="file-upload" type="file" className="sr-only" accept="image/*" onChange={(e) => handleImageChange(e, index)} />
                                        </label>
                                    </div>
                                </div>
                                 <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('fullName')}</label>
                                    <input type="text" value={member.name} onChange={e => handleMemberChange(index, 'name', e.target.value)} className={inputClasses}/>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">{t('universityId')}</label>
                                    <input type="text" value={member.universityId} onChange={e => handleMemberChange(index, 'universityId', e.target.value)} className={inputClasses}/>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="px-6 py-4 bg-gray-50 dark:bg-slate-900 rounded-b-lg mt-auto flex-shrink-0">
                        <button 
                            type="submit"
                            className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition"
                        >
                            {t('saveTeamChanges')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ManageTeamModal;