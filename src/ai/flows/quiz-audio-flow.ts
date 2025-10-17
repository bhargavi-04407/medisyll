
'use server';

/**
 * @fileOverview Provides a text-to-speech flow for quiz questions.
 * - quizAudioFlow - A function that converts quiz text to speech.
 * - QuizAudioInput - The input type for the quizAudioFlow function.
 * - QuizAudioOutput - The return type for the quizAudioFlow function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';
import wav from 'wav';

export const QuizAudioInputSchema = z.object({
  question: z.string(),
  options: z.array(z.string()),
  explanation: z.string(),
});
export type QuizAudioInput = z.infer<typeof QuizAudioInputSchema>;

export const QuizAudioOutputSchema = z.object({
  question: z.string().optional(),
  options: z.array(z.string().optional()),
  explanation: z.string().optional(),
});
export type QuizAudioOutput = z.infer<typeof QuizAudioOutputSchema>;

export async function quizAudioFlow(input: QuizAudioInput): Promise<QuizAudioOutput> {
  return quizAudioFlowInternal(input);
}

async function toWav(
    pcmData: Buffer,
    channels = 1,
    rate = 24000,
    sampleWidth = 2
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      const writer = new wav.Writer({
        channels,
        sampleRate: rate,
        bitDepth: sampleWidth * 8,
      });
  
      let bufs = [] as any[];
      writer.on('error', reject);
      writer.on('data', function (d) {
        bufs.push(d);
      });
      writer.on('end', function () {
        resolve(Buffer.concat(bufs).toString('base64'));
      });
  
      writer.write(pcmData);
      writer.end();
    });
}

const quizAudioFlowInternal = ai.defineFlow(
  {
    name: 'quizAudioFlow',
    inputSchema: QuizAudioInputSchema,
    outputSchema: QuizAudioOutputSchema,
  },
  async ({question, options, explanation}) => {
    const allText = [question, ...options, explanation];
    
    const results = await Promise.all(allText.map(async (text) => {
        if (!text) return undefined;
        try {
            const { media } = await ai.generate({
                model: googleAI.model('gemini-2.5-flash-preview-tts'),
                config: {
                    responseModalities: ['AUDIO'],
                    speechConfig: {
                        voiceConfig: {
                        prebuiltVoiceConfig: { voiceName: 'Algenib' },
                        },
                    },
                },
                prompt: text,
            });
    
            if (!media) return undefined;

            const audioBuffer = Buffer.from(
                media.url.substring(media.url.indexOf(',') + 1),
                'base64'
            );
            const audioBase64 = await toWav(audioBuffer);
            return `data:audio/wav;base64,${audioBase64}`;
        } catch (e) {
            console.error(`Failed to generate audio for text: "${text}"`, e);
            return undefined;
        }
    }));

    return {
        question: results[0],
        options: results.slice(1, options.length + 1),
        explanation: results[results.length - 1]
    };
  }
);
