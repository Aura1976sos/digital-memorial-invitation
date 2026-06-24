'use client';

import { useEffect, useState } from 'react';
import { siteConfig } from '@/lib/siteConfig';

function formatValue(value: number) {
    return String(value).padStart(2, '0');
}

export function CountdownTimer() {
    const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

    useEffect(() => {
        const target = new Date(siteConfig.countdown.target).getTime();
        const interval = window.setInterval(() => {
            const now = Date.now();
            const diff = Math.max(0, target - now);
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
            const minutes = Math.floor((diff / (1000 * 60)) % 60);
            const seconds = Math.floor((diff / 1000) % 60);
            setTime({ days, hours, minutes, seconds });
        }, 1000);
        return () => window.clearInterval(interval);
    }, []);

    return (
        <div className="grid gap-4 sm:grid-cols-4 text-center">
            {[
                { label: 'Days', value: time.days },
                { label: 'Hours', value: time.hours },
                { label: 'Minutes', value: time.minutes },
                { label: 'Seconds', value: time.seconds }
            ].map((item) => (
                <div key={item.label} className="glass-card rounded-3xl border p-5 text-center shadow-card backdrop-blur-xl">
                    <p className="text-4xl font-semibold text-[#5a2f56]">{formatValue(item.value)}</p>
                    <span className="text-sm uppercase tracking-[0.3em] text-[#7f5e78]">{item.label}</span>
                </div>
            ))}
        </div>
    );
}
