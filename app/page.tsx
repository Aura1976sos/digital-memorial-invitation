'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { siteConfig } from '@/lib/siteConfig';
import { CountdownTimer } from '@/components/CountdownTimer';
import { SocialShareButtons } from '@/components/SocialShareButtons';
import { TributeForm } from '@/components/TributeForm';
import { LiveStreamSection } from '@/components/LiveStreamSection';
import { MapCard } from '@/components/MapCard';
import { DarkModeToggle } from '@/components/DarkModeToggle';
import { BackToTopButton } from '@/components/BackToTopButton';
import { BookOpen, Heart, Music2, Download, Printer, Calendar, QrCode } from 'lucide-react';

const mapUrls = {
    'Service of Songs': 'https://www.google.com/maps/search/?api=1&query=Family+Compound+Afaha+Akpan+Ekpo',
    'Funeral Service': 'https://www.google.com/maps/search/?api=1&query=Ishiet+Erong+Primary+School+Etinan',
    'Thanksgiving Service': 'https://www.google.com/maps/search/?api=1&query=Qua+Iboe+Church+Afaha+Akpan+Ekpo'
};

export default function Home() {
    return (
        <main className="relative overflow-hidden pb-24">
            <div className="pointer-events-none absolute inset-0 bg-flourish opacity-80" />
            <div className="relative mx-auto flex max-w-7xl flex-col gap-16 px-6 py-10 sm:px-8 lg:px-10">
                <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-sm uppercase tracking-[0.35em] text-[#8f5a8b]">Celebration of Life</p>
                        <h1 className="mt-4 text-5xl font-semibold leading-tight text-[#3e2640] sm:text-6xl">Deaconess Jenny Onofiok Ufot</h1>
                        <p className="mt-3 text-lg text-[#705475]">(Nee Hanson Inyang)</p>
                    </div>
                    <DarkModeToggle />
                </header>

                <motion.section initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
                    <div className="space-y-6">
                        <div className="rounded-[2rem] border border-[#d9b8d6] bg-white/85 p-8 shadow-card backdrop-blur-xl">
                            <p className="text-sm uppercase tracking-[0.34em] text-[#8b5c88]">In Loving Memory</p>
                            <h2 className="mt-4 text-4xl font-semibold text-[#3e2640]">1930 – 2026</h2>
                            <p className="mt-4 max-w-xl text-base leading-8 text-[#6f526e]">A premium invitation honoring a life of faith, love, and service, thoughtfully designed to share with family and friends.</p>
                            <div className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f5e5ef] px-5 py-4 text-sm font-semibold text-[#7f4d7e] shadow-sm">
                                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#e7c7de] text-[#6e345f]">96</span>
                                <span>{siteConfig.hero.badge}</span>
                            </div>
                        </div>

                        <div className="glass-card rounded-[2rem] border p-8 shadow-card backdrop-blur-xl">
                            <p className="text-xl leading-9 text-[#513a56]">The Family of Late Elder O. A. Ufot, MNI, sadly announces the passing of our beloved mother, grandmother and great-grandmother.</p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3">
                            {siteConfig.events.map((event) => (
                                <motion.article key={event.title} whileHover={{ y: -6 }} className="glass-card rounded-[2rem] border p-6 shadow-card transition">
                                    <div className="flex items-center gap-3 text-[#7a4f76]">
                                        {event.icon === 'music' ? <Music2 className="h-6 w-6" /> : event.icon === 'bookOpen' ? <BookOpen className="h-6 w-6" /> : <Heart className="h-6 w-6" />}
                                        <h3 className="text-xl font-semibold text-[#472c46]">{event.title}</h3>
                                    </div>
                                    <p className="mt-4 text-sm text-[#7d5e7d]">{event.date}</p>
                                    <div className="mt-4 space-y-1 text-sm leading-6 text-[#6c506c]">
                                        {event.venue.map((line) => (<p key={line}>{line}</p>))}
                                    </div>
                                    <p className="mt-4 text-base font-semibold text-[#5f3d6d]">Time: {event.time}</p>
                                </motion.article>
                            ))}
                        </div>
                    </div>

                    <div className="relative rounded-[2.5rem] border border-[#d8b6d3] bg-white/85 p-6 shadow-card backdrop-blur-xl">
                        <div className="absolute -left-16 top-6 h-32 w-32 rounded-full bg-pink-200/60 blur-2xl" />
                        <div className="absolute -right-10 bottom-8 h-28 w-28 rounded-full bg-purple-200/70 blur-2xl" />
                        <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-[#fdeaf2] p-4">
                            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.75),_transparent_45%)]" />
                            <Image src="/portrait.jpg" alt="Deaconess Jenny Onofiok Ufot" width={680} height={840} className="relative h-full w-full rounded-[1.75rem] object-cover" />
                        </div>
                    </div>
                </motion.section>

                <section id="countdown" className="grid gap-8 rounded-[2rem] border border-[#d9b8d6] bg-white/90 p-8 shadow-card backdrop-blur-xl">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.35em] text-[#8c5c8c]">Countdown to Service</p>
                            <h2 className="mt-3 text-3xl font-semibold text-[#41263d]">{siteConfig.countdown.label}</h2>
                        </div>
                        <div className="inline-flex items-center gap-3 rounded-full bg-[#f7e5f0] px-4 py-3 text-sm text-[#7d4c80] shadow-sm">Live in loving memory</div>
                    </div>
                    <CountdownTimer />
                </section>

                <section id="biography" className="grid gap-8 lg:grid-cols-[0.95fr_0.45fr]">
                    <div className="glass-card rounded-[2rem] border p-8 shadow-card backdrop-blur-xl">
                        <p className="text-sm uppercase tracking-[0.35em] text-[#8c5c8c]">Biography</p>
                        <h2 className="mt-4 text-3xl font-semibold text-[#41263d]">{siteConfig.biography.heading}</h2>
                        <p className="mt-6 leading-8 text-[#6f536f]">{siteConfig.biography.content}</p>
                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-[1.75rem] border border-[#e1c9d9] bg-[#fff1f8] p-6">
                                <p className="text-sm uppercase tracking-[0.3em] text-[#8c5c8c]">Legacy</p>
                                <p className="mt-3 text-sm text-[#6f506d]">A trusted church leader, devoted mother, and graceful grandmother.</p>
                            </div>
                            <div className="rounded-[1.75rem] border border-[#e1c9d9] bg-[#f9eff6] p-6">
                                <p className="text-sm uppercase tracking-[0.3em] text-[#8c5c8c]">Faith</p>
                                <p className="mt-3 text-sm text-[#6f506d]">A life lived with Christian hope, compassion, and quiet strength.</p>
                            </div>
                        </div>
                    </div>
                    <div className="glass-card rounded-[2rem] border p-8 shadow-card backdrop-blur-xl">
                        <p className="text-sm uppercase tracking-[0.35em] text-[#8c5c8c]">Gallery</p>
                        <h2 className="mt-4 text-3xl font-semibold text-[#41263d]">Images</h2>
                        <div className="mt-6 grid gap-4">
                            {siteConfig.gallery.map((item) => (
                                <div key={item.alt} className="group relative overflow-hidden rounded-[1.75rem] border border-[#e2c7d9] bg-[#fdeaf0] shadow-sm">
                                    <Image src={item.src} alt={item.alt} width={740} height={740} className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-105" />
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1f1120]/80 to-transparent p-5 text-white opacity-0 transition duration-300 group-hover:opacity-100">
                                        <p className="text-sm font-semibold">Family Portrait</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="tributes" className="grid gap-8">
                    <TributeForm />
                </section>

                <section id="livestream" className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
                    <LiveStreamSection />
                    <div className="glass-card rounded-[2rem] border p-8 shadow-card backdrop-blur-xl">
                        <p className="text-sm uppercase tracking-[0.35em] text-[#8c5c8c]">Print & Save</p>
                        <h2 className="mt-4 text-3xl font-semibold text-[#41263d]">Invitation Extras</h2>
                        <div className="mt-8 grid gap-4">
                            <button className="inline-flex items-center justify-between rounded-[1.75rem] border border-[#d9b8d6] bg-white/95 px-5 py-4 text-left text-[#6d4a72] transition hover:-translate-y-1">
                                <span>Download Invitation</span>
                                <Download className="h-5 w-5" />
                            </button>
                            <button className="inline-flex items-center justify-between rounded-[1.75rem] border border-[#d9b8d6] bg-white/95 px-5 py-4 text-left text-[#6d4a72] transition hover:-translate-y-1">
                                <span>Add to Calendar</span>
                                <Calendar className="h-5 w-5" />
                            </button>
                            <button onClick={() => window.print()} className="inline-flex items-center justify-between rounded-[1.75rem] border border-[#d9b8d6] bg-white/95 px-5 py-4 text-left text-[#6d4a72] transition hover:-translate-y-1">
                                <span>Print Invitation</span>
                                <Printer className="h-5 w-5" />
                            </button>
                            <button className="inline-flex items-center justify-between rounded-[1.75rem] border border-[#d9b8d6] bg-white/95 px-5 py-4 text-left text-[#6d4a72] transition hover:-translate-y-1">
                                <span>Generate QR Code</span>
                                <QrCode className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                </section>

                <section id="directions" className="grid gap-6 md:grid-cols-3">
                    {siteConfig.events.map((event) => (
                        <MapCard key={event.title} title={event.title} venue={event.venue} mapUrl={mapUrls[event.title] ?? '#'} />
                    ))}
                </section>

                <section id="contact" className="grid gap-6 md:grid-cols-3">
                    <div className="glass-card rounded-[2rem] border p-6 shadow-card backdrop-blur-xl">
                        <p className="text-sm uppercase tracking-[0.35em] text-[#8c5c8c]">Contact Family</p>
                        <h3 className="mt-4 text-xl font-semibold text-[#41263d]">Call</h3>
                        <p className="mt-3 text-sm text-[#6f536f]">{siteConfig.contact.phone}</p>
                    </div>
                    <div className="glass-card rounded-[2rem] border p-6 shadow-card backdrop-blur-xl">
                        <p className="text-sm uppercase tracking-[0.35em] text-[#8c5c8c]">Contact Family</p>
                        <h3 className="mt-4 text-xl font-semibold text-[#41263d]">WhatsApp</h3>
                        <a href={siteConfig.contact.whatsapp} className="mt-3 inline-block text-sm font-semibold text-[#8b5c8c]">Send message</a>
                    </div>
                    <div className="glass-card rounded-[2rem] border p-6 shadow-card backdrop-blur-xl">
                        <p className="text-sm uppercase tracking-[0.35em] text-[#8c5c8c]">Contact Family</p>
                        <h3 className="mt-4 text-xl font-semibold text-[#41263d]">Email</h3>
                        <a href={`mailto:${siteConfig.contact.email}`} className="mt-3 inline-block text-sm font-semibold text-[#8b5c8c]">{siteConfig.contact.email}</a>
                    </div>
                </section>

                <section id="share" className="glass-card rounded-[2rem] border p-8 shadow-card backdrop-blur-xl">
                    <div className="grid gap-5">
                        <div>
                            <p className="text-sm uppercase tracking-[0.35em] text-[#8c5c8c]">Share Invitation</p>
                            <h2 className="mt-4 text-3xl font-semibold text-[#41263d]">Share the memorial invitation</h2>
                        </div>
                        <SocialShareButtons />
                    </div>
                </section>

                <footer className="rounded-[2rem] border border-[#d9b8d6] bg-white/90 px-8 py-8 text-center text-[#6f526e] shadow-card backdrop-blur-xl">
                    <p className="text-lg font-semibold text-[#432d45]">May Her Soul Rest in Perfect Peace. Amen.</p>
                    <p className="mt-3 text-sm">For and on behalf of the family, Dr. Onofiok Andrew Ufot</p>
                </footer>
            </div>
            <BackToTopButton />
        </main>
    );
}
