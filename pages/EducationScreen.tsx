import React, { useContext } from 'react';
import { AppContext } from '../contexts/AppContext';
import { Condition } from '../types';
import { BookOpenIcon } from '../components/icons/BookOpenIcon';

const EducationCard: React.FC<{title: string; content: string}> = ({ title, content }) => (
    <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-indigo-500">
        <div className="flex items-center mb-2">
            <BookOpenIcon className="h-6 w-6 text-indigo-600 mr-3" />
            <h3 className="text-lg font-bold text-gray-800">{title}</h3>
        </div>
        <p className="text-gray-700 leading-relaxed">{content}</p>
    </div>
);

const EducationScreen: React.FC = () => {
    const { user, strings } = useContext(AppContext);
    
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">{strings.education}</h1>
            <div className="space-y-4">
                {user?.condition === Condition.HTN && (
                    <EducationCard title={strings.htnTitle} content={strings.htnContent} />
                )}
                {user?.condition === Condition.HIV && (
                    <EducationCard title={strings.hivTitle} content={strings.hivContent} />
                )}
                 <EducationCard title={strings.utiTitle} content={strings.utiContent} />
            </div>
        </div>
    );
};

export default EducationScreen;