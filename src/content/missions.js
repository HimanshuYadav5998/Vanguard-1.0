// Populate MISSIONS when official problem statements are ready.
// Schema per item:
// {
//   id: 'MSN-01',
//   title: 'Mission Title',
//   battleZone: 'Tech & AI' | 'Eco & Sustainability' | 'Hybrid Systems',
//   threatLevel: 'Tactical Challenge' | 'Advanced Mission' | 'Elite Operation',
//   description: 'Short briefing summary...',
//   expectedOutcome: 'Deliverable expected...',
//   tags: ['Tag 1', 'Tag 2'],
//   briefingDetails: ['Parameter 1', 'Parameter 2'],
// }

export const BATTLE_ZONES = [
  'All Zones',
  'Tech & AI',
  'Eco & Sustainability',
  'Hybrid Systems',
];

export const MISSIONS = [];

export const CLASSIFIED_MISSIONS = [
  {
    id: 'MISSION 01',
    title: 'CLASSIFIED',
    battleZone: 'Tech & AI',
    threatLevel: 'Tactical Challenge',
    statusLabel: 'BRIEFING AT LAUNCH',
    description: 'Problem statement to be announced.',
    expectedOutcome: 'To be announced.',
    tags: ['REDACTED', 'TBA'],
  },
  {
    id: 'MISSION 02',
    title: 'CLASSIFIED',
    battleZone: 'Eco & Sustainability',
    threatLevel: 'Advanced Mission',
    statusLabel: 'BRIEFING AT LAUNCH',
    description: 'Problem statement to be announced.',
    expectedOutcome: 'To be announced.',
    tags: ['REDACTED', 'TBA'],
  },
  {
    id: 'MISSION 03',
    title: 'CLASSIFIED',
    battleZone: 'Hybrid Systems',
    threatLevel: 'Elite Operation',
    statusLabel: 'BRIEFING AT LAUNCH',
    description: 'Problem statement to be announced.',
    expectedOutcome: 'To be announced.',
    tags: ['REDACTED', 'TBA'],
  },
];
