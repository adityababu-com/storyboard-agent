'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Film, Sparkles } from 'lucide-react';

export default function LoadingState() {
    const bars = Array.from({ length: 12 }, (_, i) => i);

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-24 gap-8"
            >
                {/* Film reel animation */}
                <div className="relative">
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        className="relative w-24 h-24"
                    >
                        {bars.map((i) => (
                            <motion.div
                                key={i}
                                className="absolute w-1.5 h-6 rounded-full"
                                style={{
                                    background: `hsl(${270 + i * 8}, 70%, ${65 + i * 2}%)`,
                                    top: '50%',
                                    left: '50%',
                                    transformOrigin: '0 -20px',
                                    transform: `rotate(${i * 30}deg)`,
                                }}
                                animate={{ opacity: [0.3, 1, 0.3] }}
                                transition={{
                                    duration: 1.5,
                                    repeat: Infinity,
                                    delay: i * 0.12,
                                }}
                            />
                        ))}
                    </motion.div>
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Film className="w-8 h-8 text-violet-400" />
                    </motion.div>
                </div>

                {/* Status text */}
                <div className="text-center space-y-3">
                    <motion.div
                        className="flex items-center gap-2 text-lg font-semibold text-white/90"
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    >
                        <Sparkles className="w-5 h-5 text-violet-400" />
                        Crafting your cinematic storyboard
                        <Sparkles className="w-5 h-5 text-violet-400" />
                    </motion.div>
                    <p className="text-sm text-white/40 max-w-xs">
                        Our AI Creative Director is designing 22 premium frames for your ad...
                    </p>
                </div>

                {/* Progress film strip */}
                <div className="flex gap-1.5 mt-4">
                    {Array.from({ length: 22 }, (_, i) => (
                        <motion.div
                            key={i}
                            className="w-2 h-3 rounded-sm"
                            style={{ background: 'rgba(139, 92, 246, 0.15)' }}
                            animate={{
                                background: [
                                    'rgba(139, 92, 246, 0.15)',
                                    'rgba(139, 92, 246, 0.8)',
                                    'rgba(139, 92, 246, 0.3)',
                                ],
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                delay: i * 0.13,
                            }}
                        />
                    ))}
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
