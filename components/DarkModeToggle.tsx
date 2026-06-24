'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export function DarkModeToggle() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const stored = window.localStorage.getItem('memorial-dark');
        const initial = stored === 'true' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches);
        setIsDark(initial);
        document.documentElement.classList.toggle('dark', initial);
    }, []);

    const toggle = () => {
        const next = !isDark;
        setIsDark(next);
        document.documentElement.classList.toggle('dark', next);
        window.localStorage.setItem('memorial-dark', next.toString());
    };

    return (
        <button type="button" onClick={toggle} className="inline-flex items-center gap-3 rounded-full border border-[#d9b8d6] bg-white/80 px-4 py-2 text-sm font-semibold text-[#4a2c4c] shadow-sm backdrop-blur-xl transition hover:-translate-y-0.5 dark:bg-[#1b1220]/90 dark:text-[#f4ecf8]">
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            {isDark ? 'Light Mode' : 'Dark Mode'}
        </button>
    );
}
