'use server';
/**
 * @fileOverview Converts an array of text strings to speech.
 *
 * - quizAudioFlow - A function that takes text and returns audio data.
 * - QuizAudioInput - The input type for the quizAudioFlow function.
 * - QuizAudioOutput - The return type for the quizAudioFlow function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/google-genai';
import {z} from 'genkit';
import wav from 'wav';

export const QuizAudioInputSchema = z.object({
  texts: z.array(z.string()).describe('The text content to be converted to speech.'),
});
export type QuizAudioInput = z.infer<typeof QuizAudioInputSchema>;

export const QuizAudioOutputSchema = z.object({
  audios: z.array(z.string().optional()).describe('The audio versions of the text as data URIs.'),
});
export type QuizAudioOutput = z.infer<typeof QuizAudioOutputSchema>;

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

const flow = ai.defineFlow(
  {
    name: 'quizAudioFlow',
    inputSchema: QuizAudioInputSchema,
    outputSchema: QuizAudioOutputSchema,
  },
  async (input) => {
    const ttsPromises = input.texts.map(async (text) => {
      if (!text) return undefined;
      try {
        const { media: audioMedia } = await ai.generate({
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

        if (audioMedia) {
            const audioBuffer = Buffer.from(
                audioMedia.url.substring(audioMedia.url.indexOf(',') + 1),
                'base64'
            );
            const wavBase64 = await toWav(audioBuffer);
            return `data:audio/wav;base64,${wavBase64}`;
        }
        return undefined;
      } catch (e) {
          console.error(`TTS generation failed for text: "${text}"`, e);
          return undefined;
      }
    });
    
    const audios = await Promise.all(ttsPromises);

    return { audios };
  }
);

export async function quizAudioFlow(input: QuizAudioInput): Promise<QuizAudioOutput> {
  return flow(input);
}
