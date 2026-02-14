'use client';

import { motion } from 'framer-motion';
import { Clapperboard } from 'lucide-react';

export default function Header() {
    return (
        <motion.header
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="w-full px-6 py-4 flex items-center justify-between border-b border-white/[0.06] backdrop-blur-xl bg-black/30 fixed top-0 z-50"
        >
            <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/20">
                    <Clapperboard className="w-5 h-5 text-white" />
                </div>
                <div>
                    <h1 className="text-base font-bold text-white tracking-tight">
                        StoryBoard Agent
                    </h1>
                    <p className="text-[10px] text-white/30 font-medium tracking-widest uppercase">
                        AI Creative Director
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-[11px] text-violet-300 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Groq Llama 3.3
                </span>
            </div>
        </motion.header>
    );
}
