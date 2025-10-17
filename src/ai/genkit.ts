import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Force load the .env file from the project root.
const envPath = path.resolve(process.cwd(), '.env');
dotenv.config({ path: envPath });

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GEMINI_API_KEY,
    }),
  ],
  model: 'googleai/gemini-2.5-flash',
});
