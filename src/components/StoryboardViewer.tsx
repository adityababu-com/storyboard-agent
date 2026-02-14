'use client';

import { motion } from 'framer-motion';
import { Film, Layers } from 'lucide-react';
import { StoryboardResponse } from '@/lib/types';
import FrameCard from './FrameCard';
import ExportPanel from './ExportPanel';

interface StoryboardViewerProps {
    storyboard: StoryboardResponse;
    onReset: () => void;
}

export default function StoryboardViewer({ storyboard, onReset }: StoryboardViewerProps) {
    return (
        <div className="w-full max-w-3xl mx-auto px-4">
            {/* Storyboard header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Film className="w-5 h-5 text-violet-400" />
                            <span className="text-[11px] font-semibold uppercase tracking-widest text-violet-400/60">
                                Cinematic Storyboard
                            </span>
                        </div>
                        <h2 className="text-2xl font-bold text-white/95 tracking-tight">
                            {storyboard.title}
                        </h2>
                    </div>
                    <button
                        onClick={onReset}
                        className="flex-shrink-0 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] text-xs text-white/50 hover:text-white/80 transition-all font-medium"
                    >
                        New Storyboard
                    </button>
                </div>

                {/* Stats bar */}
                <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                        <Layers className="w-3.5 h-3.5 text-violet-400/60" />
                        <span className="text-xs text-white/50">{storyboard.totalFrames} frames</span>
                    </div>
                    <ExportPanel storyboard={storyboard} />
                </div>

                {/* Timeline progress */}
                <div className="relative h-1 w-full rounded-full bg-white/[0.04] overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full"
                    />
                </div>
            </motion.div>

            {/* Frames list */}
            <div className="space-y-4 pb-20">
                {storyboard.frames.map((frame, index) => (
                    <FrameCard key={frame.frameNumber} frame={frame} index={index} />
                ))}
            </div>

            {/* Expand all toggle at bottom */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-center py-8"
            >
                <button
                    onClick={onReset}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/15 text-sm text-violet-300 hover:text-white hover:border-violet-500/30 transition-all duration-300 font-medium"
                >
                    Generate Another Storyboard
                </button>
            </motion.div>
        </div>
    );
}
