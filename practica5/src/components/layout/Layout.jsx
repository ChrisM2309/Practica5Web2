import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
    const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

    useEffect(() => {
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    }, [isDarkMode]);

    return (
        <div className={`min-h-screen bg-gray-50 ${isDarkMode ? 'dark-theme' : ''}`}>
            <Navbar
                isDarkMode={isDarkMode}
                onToggleTheme={() => setIsDarkMode((current) => !current)}
            />
            <main>
                <Outlet />
            </main>
        </div>
    );
}
