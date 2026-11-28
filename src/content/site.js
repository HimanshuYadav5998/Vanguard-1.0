export const UNSTOP_URL = (import.meta.env.VITE_UNSTOP_URL || '').trim();
export const FORM_ENDPOINT = (import.meta.env.VITE_FORM_ENDPOINT || '').trim();

export const SITE_CONFIG = {
  name: 'VANGUARD 1.0',
  organisers: 'Eco Club × AI Developer Society',
  venue: 'ABES Engineering College, Ghaziabad, Uttar Pradesh',
  venueShort: 'ABES Engineering College, Ghaziabad',
  teamSize: '1 to 3 members per team',
  domain: 'vanguard1.co',
  domainConfirmed: false,

  // Event date (date only; keep eventStartISO empty until exact start time is confirmed)
  eventDateLabel: '12 DECEMBER 2026',
  eventDateISO: '2026-12-12',
  eventStartISO: '',

  // Unconfirmed default behind explicit flag
  prizePool: '₹1,00,000',
  prizePoolConfirmed: false,

  primaryTagline: 'THE ARENA IS CALLING.',
  primarySubTagline: 'YOUR IDEAS ARE THE WEAPONS.',
  supportingTagline: 'ENTER THE ARENA. ENGINEER THE FUTURE.',
  heroDescription:
    'The battlefield is set. The challenges are real. Assemble your squad, sharpen your strategy, and turn your imagination into innovation.',

  primaryCta: {
    label: 'WWW.ECOCLUBABES.IN',
    href: 'https://www.ecoclubabes.in',
    external: true,
    ariaLabel: 'Visit the Eco Club ABES website (opens in a new tab)',
  },

  campaignLines: {
    lockIn: 'Lock in. Gear up. Build the future.',
    assemble: 'Assemble your squad. Conquer the challenge.',
    spectator: 'Innovation is not a spectator sport.',
    oneArena: 'One arena. Infinite possibilities.',
  },

  characters: {
    axiom: {
      name: 'AXIOM',
      division: 'TECH',
      accent: 'cyan',
    },
    verda: {
      name: 'VERDA',
      division: 'NATURE',
      accent: 'green',
    },
  },

  introDialogue: [
    {
      speaker: 'AXIOM',
      division: 'TECH',
      accent: 'cyan',
      line: 'Signal locked. The campus is the arena.',
    },
    {
      speaker: 'VERDA',
      division: 'NATURE',
      accent: 'green',
      line: "Then let's grow something worth winning.",
    },
    {
      speaker: 'AXIOM × VERDA',
      division: 'SYNC',
      accent: 'both',
      line: 'VANGUARD 1.0. Round one. Build.',
    },
  ],

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'missions', label: 'Missions' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'arena', label: 'Arena' },
    { id: 'prizes', label: 'Prizes' },
    { id: 'sponsors', label: 'Sponsors' },
    { id: 'contact', label: 'Contact' },
  ],

  cta: {
    unstopActive: 'REGISTER ON UNSTOP',
    registerDisabled: 'REGISTRATION OPENING SOON',
    exploreMissions: 'EXPLORE MISSIONS',
  },

  about: {
    eyebrow: 'ABOUT',
    title: 'KNOW YOUR BATTLEGROUND.',
    lead:
      'VANGUARD 1.0 is a collegiate hackathon at ABES Engineering College, Ghaziabad, organised by Eco Club × AI Developer Society. Squads of 1 to 3 builders come together to frame ideas, build working solutions, and present them in the arena.',
    facts: [
      { label: 'ORGANISED BY', value: 'Eco Club × AI Developer Society' },
      { label: 'VENUE', value: 'ABES Engineering College, Ghaziabad, Uttar Pradesh' },
      { label: 'TEAM FORMAT', value: '1 to 3 members per team' },
    ],
  },

  vision: {
    eyebrow: 'VISION & MISSION',
    title: 'WHY WE FIGHT FOR INNOVATION.',
    visionTitle: 'THE VISION',
    visionBody:
      'To create a focused collegiate arena where engineering discipline and environmental awareness meet practical problem-solving.',
    campaignNote: 'Innovation is not a spectator sport.',
    missions: [
      {
        num: '01',
        title: 'Bridge Technology and Sustainability',
        body: 'Bring technical builders and ecological thinking together in one shared arena.',
      },
      {
        num: '02',
        title: 'Build Working Prototypes',
        body: 'Move ideas from rough concepts to testable, demonstrable builds.',
      },
      {
        num: '03',
        title: 'Support Lean Squads',
        body: 'Designed for teams of 1 to 3 members so every participant contributes directly.',
      },
      {
        num: '04',
        title: 'Focus on Real Problems',
        body: 'Ground student builds in clear problem statements and practical execution.',
      },
      {
        num: '05',
        title: 'Grow Campus Collaboration',
        body: 'Connect builders across Eco Club and AI Developer Society.',
      },
    ],
  },

  squad: {
    eyebrow: 'YOUR SQUAD',
    title: 'ASSEMBLE YOUR SQUAD.',
    lead:
      "Great victories aren't achieved alone. Enter solo, team up as a duo, or lock in as a full three-member squad—then complete your registration on Unstop.",
    campaignLine: 'Assemble your squad. Conquer the challenge.',
    registrationNote:
      'Team registration happens directly on Unstop once registration opens.',
    slots: [
      {
        slot: 'MEMBER 01',
        role: 'SQUAD MEMBER',
        accent: 'cyan',
        detail: 'Enter solo, or as the first member of a team.',
      },
      {
        slot: 'MEMBER 02',
        role: 'SQUAD MEMBER',
        accent: 'neutral',
        detail: 'Add a second teammate on Unstop.',
      },
      {
        slot: 'MEMBER 03',
        role: 'SQUAD MEMBER',
        accent: 'green',
        detail: 'Add a third teammate on Unstop (maximum 3 members per team).',
      },
    ],
  },

  contact: {
    email: '', // TBA — supplied by organisers
    socials: [
      { label: 'Instagram', href: '', handle: 'TBA' },
      { label: 'LinkedIn', href: '', handle: 'TBA' },
      { label: 'GitHub', href: '', handle: 'TBA' },
      { label: 'X / Twitter', href: '', handle: 'TBA' },
    ],
  },

  copyright:
    '© 2026 Eco Club, Technical & Operations Team, ABES Engineering College, Ghaziabad. All rights reserved.',
  disclaimer:
    'VANGUARD 1.0 is an independent college event. Not affiliated with or endorsed by Riot Games.',
};
