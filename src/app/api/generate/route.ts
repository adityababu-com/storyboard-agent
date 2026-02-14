import { NextRequest, NextResponse } from 'next/server';
import Groq from 'groq-sdk';
import { SYSTEM_PROMPT, buildUserPrompt } from '@/lib/prompt';
import { StoryboardResponse } from '@/lib/types';

export async function POST(request: NextRequest) {
    try {
        const { story, apiKey } = await request.json();

        if (!story || typeof story !== 'string' || story.trim().length === 0) {
            return NextResponse.json(
                { error: 'Please provide an advertisement story.' },
                { status: 400 }
            );
        }

        const key = apiKey || process.env.GROQ_API_KEY;

        if (!key) {
            return NextResponse.json(
                { error: 'No API key provided. Please enter your Groq API key.' },
                { status: 401 }
            );
        }

        const groq = new Groq({ apiKey: key });

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: 'system', content: SYSTEM_PROMPT },
                { role: 'user', content: buildUserPrompt(story) },
            ],
            model: 'llama-3.3-70b-versatile',
            temperature: 0.7,
            max_tokens: 8000,
            top_p: 0.9,
        });

        const content = chatCompletion.choices[0]?.message?.content;

        if (!content) {
            return NextResponse.json(
                { error: 'No response received from AI. Please try again.' },
                { status: 500 }
            );
        }

        // Parse JSON from response — handle potential markdown wrapping
        let jsonString = content.trim();
        if (jsonString.startsWith('```')) {
            jsonString = jsonString.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '');
        }

        let storyboard: StoryboardResponse;
        try {
            storyboard = JSON.parse(jsonString);
        } catch {
            return NextResponse.json(
                { error: 'Failed to parse AI response. Please try again.', raw: content },
                { status: 500 }
            );
        }

        return NextResponse.json(storyboard);
    } catch (error: unknown) {
        console.error('Generation error:', error);
        const message = error instanceof Error ? error.message : 'An unexpected error occurred';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
