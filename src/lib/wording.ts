import { config } from './config.ts';

/** Status-dependent wording. `completed` switches to past tense; nothing is closed. */
export const status = config.status;
export const isPast = status === 'completed';
export const verb = {
  held: status === 'completed' ? 'was held' : status === 'live' ? 'is being held' : 'will be held',
  cover: status === 'completed' ? 'covered' : 'covers',
  willAchieve: status === 'completed' ? 'Participants were expected to achieve' : 'Participants will achieve',
};
export const statusLine = config.statusLine[config.status];
