import * as dotenv from 'dotenv';
import * as path from 'path';

// Force load the .env file from the project root.
const envPath = path.resolve(process.cwd(), '.env');
dotenv.config({ path: envPath });

import '@/ai/flows/voice-enabled-syllabus-assistant.ts';
