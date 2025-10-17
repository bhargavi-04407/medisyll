import {config} from 'dotenv';

config({path: '.env'});

import {createAI} from 'ai/rsc';

export const AI = createAI({});
