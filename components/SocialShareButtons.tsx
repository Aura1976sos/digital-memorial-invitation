'use client';

import { Facebook, MessageCircle, Twitter, Share2, Copy } from 'lucide-react';
import { useState } from 'react';

const shareText = 'Join us in celebrating the life of Deaconess Jenny Onofiok Ufot.';
const pageUrl = typeof window !== 'undefined' ? window.location.href : 'https://example.com';

export function SocialShareButtons() {
    const [copied, setCopied] = useState(false);

    const shareData = {
        title: 'Celebration of Life Invitation',
        text: shareText,
        url: pageUrl
    };

    const handleNativeShare = async () => {
        if (navigator.share) {
            await navigator.share(shareData);
        }
    };

    const handleCopyLink = async () => {
        await navigator.clipboard.writeText(pageUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
    };

    return (
        <div className="grid gap-3 sm:grid-cols-3">
            <button type="button" onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`${shareText} ${pageUrl}`)}`, '_blank')} className="glass-card rounded-3xl border p-4 text-left shadow-card transition hover:-translate-y-1 hover:shadow-glow">
                <MessageCircle className="mb-3 h-6 w-6 text-[#b65a99]" />
                <p className="font-semibold">WhatsApp</p>
                <p className="text-sm text-[#7f5e78]">Share via WhatsApp</p>
            </button>
            <button type="button" onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(pageUrl)}`, '_blank')} className="glass-card rounded-3xl border p-4 text-left shadow-card transition hover:-translate-y-1 hover:shadow-glow">
                <Facebook className="mb-3 h-6 w-6 text-[#b65a99]" />
                <p className="font-semibold">Facebook</p>
                <p className="text-sm text-[#7f5e78]">Share this memorial invitation</p>
            </button>
            <button type="button" onClick={() => window.open(`https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(shareText)}`, '_blank')} className="glass-card rounded-3xl border p-4 text-left shadow-card transition hover:-translate-y-1 hover:shadow-glow">
                <Share2 className="mb-3 h-6 w-6 text-[#b65a99]" />
                <p className="font-semibold">Telegram</p>
                <p className="text-sm text-[#7f5e78]">Send through Telegram</p>
            </button>
            <button type="button" onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${shareText} ${pageUrl}`)}`, '_blank')} className="glass-card rounded-3xl border p-4 text-left shadow-card transition hover:-translate-y-1 hover:shadow-glow">
                <Twitter className="mb-3 h-6 w-6 text-[#b65a99]" />
                <p className="font-semibold">X</p>
                <p className="text-sm text-[#7f5e78]">Share via X</p>
            </button>
            <button type="button" onClick={handleCopyLink} className="glass-card rounded-3xl border p-4 text-left shadow-card transition hover:-translate-y-1 hover:shadow-glow">
                <Copy className="mb-3 h-6 w-6 text-[#b65a99]" />
                <p className="font-semibold">Copy Link</p>
                <p className="text-sm text-[#7f5e78]">{copied ? 'Link Copied!' : 'Copy invitation link'}</p>
            </button>
            <button type="button" onClick={handleNativeShare} className="glass-card rounded-3xl border p-4 text-left shadow-card transition hover:-translate-y-1 hover:shadow-glow">
                <Share2 className="mb-3 h-6 w-6 text-[#b65a99]" />
                <p className="font-semibold">Native Share</p>
                <p className="text-sm text-[#7f5e78]">Use device sharing</p>
            </button>
        </div>
    );
}
