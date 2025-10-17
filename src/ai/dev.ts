// This file is the entry point for the Genkit development server.

// Force load environment variables from the root .env file.
import * as dotenv from 'dotenv';
import * as path from 'path';
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

import '@/ai/flows/medical-assistant.ts';
import '@/ai/flows/voice-enabled-syllabus-assistant.ts';
