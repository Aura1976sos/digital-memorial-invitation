'use client';

import { useState } from 'react';

const initialTributes = [
    {
        name: 'Pastor Emmanuel',
        message: 'May her soul rest in peace. Her kindness and faith will be remembered always.'
    },
    {
        name: 'Grace U.',
        message: 'Thank you for your inspiration. We honor her legacy with love.'
    }
];

export function TributeForm() {
    const [tributes, setTributes] = useState(initialTributes);
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!name.trim() || !message.trim()) return;
        setTributes([{ name: name.trim(), message: message.trim() }, ...tributes]);
        setName('');
        setMessage('');
    };

    return (
        <div className="grid gap-8">
            <form onSubmit={handleSubmit} className="glass-card rounded-[2rem] border p-7 shadow-card backdrop-blur-xl">
                <div className="mb-6">
                    <p className="text-sm uppercase tracking-[0.32em] text-[#825b82]">Leave a Tribute</p>
                    <h2 className="mt-3 text-3xl font-semibold text-[#41263d]">Share Your Condolence</h2>
                    <p className="mt-2 text-sm text-[#7f5e78]">Your heartfelt message will remain visible for friends and family.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                        <span className="text-sm font-medium text-[#5d3d5c]">Name</span>
                        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="mt-2 w-full rounded-3xl border border-[#d9b8d6] bg-white/80 px-4 py-3 text-[#3d2942] shadow-sm outline-none transition focus:border-[#9f6aa3] focus:ring-2 focus:ring-[#e8cee6]/60" />
                    </label>
                    <label className="block">
                        <span className="text-sm font-medium text-[#5d3d5c]">Message</span>
                        <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={4} placeholder="Your condolence message" className="mt-2 w-full rounded-3xl border border-[#d9b8d6] bg-white/80 px-4 py-3 text-[#3d2942] shadow-sm outline-none transition focus:border-[#9f6aa3] focus:ring-2 focus:ring-[#e8cee6]/60" />
                    </label>
                </div>
                <button type="submit" className="mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#d589c4] to-[#b96ca2] px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5">Post Tribute</button>
            </form>

            <div className="grid gap-4">
                {tributes.map((tribute, index) => (
                    <article key={`${tribute.name}-${index}`} className="glass-card rounded-[2rem] border p-6 shadow-card backdrop-blur-xl">
                        <p className="text-sm text-[#7f5e78]">{tribute.message}</p>
                        <p className="mt-4 text-right font-semibold text-[#4a2842]">— {tribute.name}</p>
                    </article>
                ))}
            </div>
        </div>
    );
}
