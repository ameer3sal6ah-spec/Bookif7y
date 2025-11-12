import React, { useContext } from 'react';
import { LanguageContext } from '../locales';
import { TeamMember } from '../types';

interface AboutUsProps {
    onNavigateHome: () => void;
    teamMembers: TeamMember[];
}

const AboutUs: React.FC<AboutUsProps> = ({ onNavigateHome, teamMembers }) => {
    const { t } = useContext(LanguageContext);
    const placeholderImage = "https://st3.depositphotos.com/6672868/13701/v/450/depositphotos_137014128-stock-illustration-user-profile-icon.jpg";

    return (
        <div className="animate-fade-in">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-gray-900 dark:text-gray-100">{t('aboutUsTitle')}</h1>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">{t('aboutUsSubtitle')}</p>
                 <button onClick={onNavigateHome} className="mt-6 text-indigo-600 hover:text-indigo-800 dark:text-indigo-400 dark:hover:text-indigo-300 font-medium">
                    &larr; {t('backToHotels')}
                </button>
            </div>

            {teamMembers && teamMembers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {teamMembers.map(member => (
                        <div key={member.id} className="bg-white dark:bg-slate-800 rounded-lg shadow-lg text-center p-8 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl">
                            <img 
                                className="w-32 h-32 rounded-full mx-auto mb-6 border-4 border-indigo-200 dark:border-indigo-700 object-cover bg-gray-300" 
                                src={member.imageUrl || placeholderImage} 
                                alt={member.name} 
                            />
                            <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200">{member.name}</h3>
                            <p className="text-gray-500 dark:text-gray-400 mt-1">{t('universityId')}: {member.universityId}</p>
                        </div>
                    ))}
                </div>
            ) : (
                 <div className="text-center py-16 bg-gray-50 dark:bg-slate-800 rounded-lg">
                    <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300">{t('aboutUsEmptyTitle')}</h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-2">{t('aboutUsEmptySubtitle')}</p>
                </div>
            )}
        </div>
    );
};

export default AboutUs;