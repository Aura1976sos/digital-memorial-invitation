'use client';

import { MonitorPlay, Video } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

export function LiveStreamSection() {
    return (
        <div className="glass-card rounded-[2rem] border p-6 shadow-card backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-4">
                <MonitorPlay className="h-7 w-7 text-[#8b5c88]" />
                <div>
                    <p className="text-sm uppercase tracking-[0.28em] text-[#8b5c88]">{siteConfig.livestream.title}</p>
                    <h2 className="mt-2 text-2xl font-semibold text-[#41263d]">Live Stream</h2>
                </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
                {siteConfig.livestream.placeholders.map((item) => (
                    <div key={item} className="rounded-3xl border border-[#d9b8d6] bg-white/80 p-5 text-center shadow-sm">
                        <Video className="mx-auto mb-4 h-8 w-8 text-[#9f6aa3]" />
                        <p className="font-semibold text-[#4a2842]">{item}</p>
                        <p className="mt-2 text-sm text-[#7f5e78]">{siteConfig.livestream.message}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
