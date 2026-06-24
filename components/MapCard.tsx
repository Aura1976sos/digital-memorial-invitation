'use client';

import { Compass, MapPin, ExternalLink } from 'lucide-react';

interface MapCardProps {
    title: string;
    venue: string[];
    mapUrl: string;
}

export function MapCard({ title, venue, mapUrl }: MapCardProps) {
    return (
        <div className="glass-card rounded-[2rem] border p-6 shadow-card backdrop-blur-xl transition hover:-translate-y-1">
            <div className="flex items-center gap-3 text-[#7f5e78]">
                <MapPin className="h-5 w-5" />
                <h3 className="text-lg font-semibold text-[#45304a]">{title}</h3>
            </div>
            <div className="mt-4 space-y-1 text-sm text-[#6f546e]">
                {venue.map((line) => (
                    <p key={line}>{line}</p>
                ))}
            </div>
            <a href={mapUrl} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#d89cca]/10 px-4 py-3 text-sm font-semibold text-[#5f3d62] transition hover:bg-[#d89cca]/20">
                <ExternalLink className="h-4 w-4" /> Get Directions
            </a>
        </div>
    );
}
