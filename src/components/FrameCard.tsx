'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    ChevronDown,
    ChevronUp,
    Camera,
    Move3D,
    Sun,
    Palette,
    User,
    MapPin,
    Image,
    Video,
    Copy,
    Check,
} from 'lucide-react';
import { StoryboardFrame } from '@/lib/types';

interface FrameCardProps {
    frame: StoryboardFrame;
    index: number;
}

const propertyConfig = [
    { key: 'narrativeBeat', label: 'Narrative Beat', icon: Film, color: 'violet' },
    { key: 'cinematicVisualDescription', label: 'Cinematic Visual', icon: Camera, color: 'blue' },
    { key: 'shotTypeCameraLanguage', label: 'Shot Type & Camera', icon: Camera, color: 'cyan' },
    { key: 'cameraMovementEnergy', label: 'Camera Movement', icon: Move3D, color: 'teal' },
    { key: 'lightingAtmosphere', label: 'Lighting & Atmosphere', icon: Sun, color: 'amber' },
    { key: 'colorPaletteControl', label: 'Color & Palette', icon: Palette, color: 'pink' },
    { key: 'subjectCharacterAction', label: 'Subject Action', icon: User, color: 'emerald' },
    { key: 'environmentTextureDetails', label: 'Environment & Texture', icon: MapPin, color: 'orange' },
] as const;

function Film(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
            <rect width="18" height="18" x="3" y="3" rx="2" /><path d="M7 3v18" /><path d="M3 7.5h4" /><path d="M3 12h18" /><path d="M3 16.5h4" /><path d="M17 3v18" /><path d="M17 7.5h4" /><path d="M17 16.5h4" />
        </svg>
    );
}

const colorMap: Record<string, string> = {
    violet: 'from-violet-500/20 to-violet-600/5 border-violet-500/20 text-violet-300',
    blue: 'from-blue-500/20 to-blue-600/5 border-blue-500/20 text-blue-300',
    cyan: 'from-cyan-500/20 to-cyan-600/5 border-cyan-500/20 text-cyan-300',
    teal: 'from-teal-500/20 to-teal-600/5 border-teal-500/20 text-teal-300',
    amber: 'from-amber-500/20 to-amber-600/5 border-amber-500/20 text-amber-300',
    pink: 'from-pink-500/20 to-pink-600/5 border-pink-500/20 text-pink-300',
    emerald: 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/20 text-emerald-300',
    orange: 'from-orange-500/20 to-orange-600/5 border-orange-500/20 text-orange-300',
};

function CopyButton({ text, label }: { text: string; label: string }) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-[11px] text-white/50 hover:text-white/80 transition-all duration-200 font-medium"
        >
            {copied ? (
                <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                </>
            ) : (
                <>
                    <Copy className="w-3 h-3" />
                    {label}
                </>
            )}
        </button>
    );
}

export default function FrameCard({ frame, index }: FrameCardProps) {
    const [expanded, setExpanded] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            className="group relative"
        >
            {/* Timeline connector */}
            {index > 0 && (
                <div className="absolute -top-6 left-8 w-px h-6 bg-gradient-to-b from-transparent to-violet-500/30" />
            )}

            <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm overflow-hidden hover:border-violet-500/20 transition-all duration-300">
                {/* Frame header */}
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="w-full flex items-start gap-4 p-5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    {/* Frame number badge */}
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/10 border border-violet-500/20 flex flex-col items-center justify-center">
                        <span className="text-[10px] text-violet-400/60 font-medium uppercase tracking-wider">Frame</span>
                        <span className="text-xl font-bold text-white/90">{frame.frameNumber}</span>
                    </div>

                    {/* Narrative beat preview */}
                    <div className="flex-1 min-w-0 pt-1">
                        <h3 className="text-sm font-semibold text-white/90 mb-1 leading-snug">
                            {frame.narrativeBeat}
                        </h3>
                        <p className="text-xs text-white/35 line-clamp-2 leading-relaxed">
                            {frame.cinematicVisualDescription}
                        </p>
                    </div>

                    {/* Expand toggle */}
                    <div className="flex-shrink-0 pt-2">
                        {expanded ? (
                            <ChevronUp className="w-5 h-5 text-white/30" />
                        ) : (
                            <ChevronDown className="w-5 h-5 text-white/30" />
                        )}
                    </div>
                </button>

                {/* Expanded content */}
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        transition={{ duration: 0.3 }}
                        className="border-t border-white/[0.04]"
                    >
                        {/* Property cards */}
                        <div className="p-5 space-y-3">
                            {propertyConfig.map(({ key, label, icon: Icon, color }) => {
                                const value = frame[key as keyof StoryboardFrame];
                                if (!value) return null;

                                return (
                                    <div
                                        key={key}
                                        className={`rounded-xl p-4 bg-gradient-to-r ${colorMap[color]} border border-opacity-20`}
                                    >
                                        <div className="flex items-center gap-2 mb-2">
                                            <Icon className="w-3.5 h-3.5 opacity-70" />
                                            <span className="text-[11px] font-semibold uppercase tracking-wider opacity-70">
                                                {label}
                                            </span>
                                        </div>
                                        <p className="text-sm text-white/80 leading-relaxed">
                                            {String(value)}
                                        </p>
                                    </div>
                                );
                            })}

                            {/* Prompt sections — special treatment */}
                            <div className="mt-6 space-y-4">
                                {/* Image Generation Prompt */}
                                <div className="rounded-xl p-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/5 border border-indigo-500/15">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <Image className="w-3.5 h-3.5 text-indigo-300" />
                                            <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-300/70">
                                                Image Generation Prompt
                                            </span>
                                        </div>
                                        <CopyButton text={frame.imageGenerationPrompt} label="Copy Prompt" />
                                    </div>
                                    <p className="text-sm text-white/70 leading-relaxed font-mono bg-black/20 rounded-lg p-3">
                                        {frame.imageGenerationPrompt}
                                    </p>
                                </div>

                                {/* Video Generation Prompt */}
                                <div className="rounded-xl p-4 bg-gradient-to-r from-rose-500/10 to-pink-500/5 border border-rose-500/15">
                                    <div className="flex items-center justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <Video className="w-3.5 h-3.5 text-rose-300" />
                                            <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-300/70">
                                                Video Generation Prompt
                                            </span>
                                        </div>
                                        <CopyButton text={frame.videoGenerationPrompt} label="Copy Prompt" />
                                    </div>
                                    <p className="text-sm text-white/70 leading-relaxed font-mono bg-black/20 rounded-lg p-3">
                                        {frame.videoGenerationPrompt}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.div>
    );
}
