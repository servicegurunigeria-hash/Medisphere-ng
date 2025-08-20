import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AppContext } from '../contexts/AppContext';
import { HomeIcon } from './icons/HomeIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { ActivityIcon } from './icons/ActivityIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { SettingsIcon } from './icons/SettingsIcon';

const BottomNav: React.FC = () => {
    const { strings } = useContext(AppContext);
    const navItems = [
        { path: '/', label: strings.home, icon: HomeIcon },
        { path: '/adherence', label: strings.adherence, icon: CalendarIcon },
        { path: '/tracking', label: strings.tracking, icon: ActivityIcon },
        { path: '/education', label: strings.education, icon: BookOpenIcon },
        { path: '/settings', label: strings.settings, icon: SettingsIcon },
    ];

    const navLinkClasses = "flex flex-col items-center justify-center text-center text-gray-600 w-full pt-2 pb-1 transition-colors duration-200";
    const activeNavLinkClasses = "text-indigo-600";

    return (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex justify-around max-w-md mx-auto">
            {navItems.map(({ path, label, icon: Icon }) => (
                <NavLink
                    key={path}
                    to={path}
                    className={({ isActive }) => `${navLinkClasses} ${isActive ? activeNavLinkClasses : ''}`}
                >
                    <Icon className="h-6 w-6 mb-1" />
                    <span className="text-xs font-medium">{label}</span>
                </NavLink>
            ))}
        </nav>
    );
};

export default BottomNav;