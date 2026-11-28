export const ARENA_DATA = {
  eyebrow: 'THE ARENA',
  title: 'THE ARENA.',
  venueName: 'ABES Engineering College',
  locationLine: 'Ghaziabad, Uttar Pradesh',
  venueBlocks: ['Kalpana Chawla Block', 'ABES Engineering College Auditorium'],
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=ABES+Engineering+College+Ghaziabad',

  // Percentage coordinates aligned flush over the baked-in blank plates on 1600x813 map-hud-minimap
  hudPlates: [
    {
      id: 'plate-north',
      label: 'SECTOR 01 // AXIOM',
      sublabel: 'CAMPUS WEST',
      accent: 'cyan',
      leftPct: 15.2,
      topPct: 14.0,
      minWidthPct: 12.2,
    },
    {
      id: 'plate-south',
      label: 'SECTOR 02 // VERDA',
      sublabel: 'CAMPUS EAST',
      accent: 'green',
      rightPct: 14.2,
      topPct: 62.6,
      minWidthPct: 14.0,
    },
  ],

  // Recolours the violet pin completely to AXIOM cyan (#36D6E7) and pairs VERDA green (#7CFF4F)
  pins: [
    {
      id: 'pin-axiom',
      label: 'AXIOM NODE',
      accent: 'cyan',
      leftPct: 8.5,
      topPct: 18.8,
      widthPct: 6.4,
      heightPct: 20.0,
      zone: 'Main Gate Plaza',
    },
    {
      id: 'pin-verda',
      label: 'VERDA NODE',
      accent: 'green',
      leftPct: 87.3,
      topPct: 71.2,
      widthPct: 5.5,
      heightPct: 17.5,
      zone: 'Solar Deck & Green Field',
    },
  ],

  // Decorative map labels (editable)
  zones: [
    { code: 'Z-01', name: 'Main Gate Plaza', detail: 'Decorative map marker' },
    { code: 'Z-02', name: 'Solar Deck', detail: 'Decorative map marker' },
    { code: 'Z-03', name: 'Central Field', detail: 'Decorative map marker' },
  ],
};
