'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileJson, FileText, Check } from 'lucide-react';
import { StoryboardResponse } from '@/lib/types';

interface ExportPanelProps {
    storyboard: StoryboardResponse;
}

export default function ExportPanel({ storyboard }: ExportPanelProps) {
    const [exportedType, setExportedType] = useState<string | null>(null);

    const downloadFile = (content: string, filename: string, type: string) => {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.click();
        URL.revokeObjectURL(url);
    };

    const exportJSON = () => {
        downloadFile(
            JSON.stringify(storyboard, null, 2),
            `storyboard-${Date.now()}.json`,
            'application/json'
        );
        setExportedType('json');
        setTimeout(() => setExportedType(null), 2000);
    };

    const exportMarkdown = () => {
        let md = `# ${storyboard.title}\n\n`;
        md += `**Total Frames:** ${storyboard.totalFrames}\n\n---\n\n`;

        storyboard.frames.forEach((frame) => {
            md += `## Frame ${frame.frameNumber}\n\n`;
            md += `### Narrative Beat\n${frame.narrativeBeat}\n\n`;
            md += `### Cinematic Visual Description\n${frame.cinematicVisualDescription}\n\n`;
            md += `### Shot Type & Camera Language\n${frame.shotTypeCameraLanguage}\n\n`;
            md += `### Camera Movement & Energy\n${frame.cameraMovementEnergy}\n\n`;
            md += `### Lighting & Atmosphere\n${frame.lightingAtmosphere}\n\n`;
            md += `### Color & Palette Control\n${frame.colorPaletteControl}\n\n`;
            md += `### Subject / Character Action\n${frame.subjectCharacterAction}\n\n`;
            md += `### Environment & Texture Details\n${frame.environmentTextureDetails}\n\n`;
            md += `### Image Generation Prompt\n\`\`\`\n${frame.imageGenerationPrompt}\n\`\`\`\n\n`;
            md += `### Video Generation Prompt\n\`\`\`\n${frame.videoGenerationPrompt}\n\`\`\`\n\n`;
            md += `---\n\n`;
        });

        downloadFile(md, `storyboard-${Date.now()}.md`, 'text/markdown');
        setExportedType('md');
        setTimeout(() => setExportedType(null), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 flex-wrap"
        >
            <span className="text-xs text-white/30 font-medium flex items-center gap-1.5">
                <Download className="w-3.5 h-3.5" />
                Export
            </span>

            <button
                onClick={exportJSON}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] hover:border-violet-500/20 text-xs text-white/60 hover:text-white/90 transition-all duration-200 font-medium"
            >
                {exportedType === 'json' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                    <FileJson className="w-3.5 h-3.5" />
                )}
                JSON
            </button>

            <button
                onClick={exportMarkdown}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] hover:border-violet-500/20 text-xs text-white/60 hover:text-white/90 transition-all duration-200 font-medium"
            >
                {exportedType === 'md' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                    <FileText className="w-3.5 h-3.5" />
                )}
                Markdown
            </button>
        </motion.div>
    );
}
