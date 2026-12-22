import type { Examples } from './examples';

/** A band in a hall, a quartet, a long night of dancing, and a club that says little. */
export const TICKET: Examples = {
  doors: ['18:30', '19:00', '22:00', '20:00'],
  starts: ['20:00', '19:30', '22:30', '21:00'],
  length: [180, 115, 360, 90],
  loudness: [
    { value: 99, unit: 'dB' },
    { value: 72, unit: 'dB' },
    { value: 101, unit: 'dB' },
    undefined,
  ],
  age: [
    { from: 6, to: 99 },
    { from: 4, to: 99 },
    { from: 18, to: 99 },
    { from: 16, to: 99 },
  ],
  'line-up': [
    [
      'Low Tide | Support | 40 | Two voices and a cello',
      'Break | Support | 20 | ',
      'The Copper Row | Main act | 75 | The whole new record',
      'The Copper Row | Main act | 25 | The old songs, and what you shout for',
      'After-show in the foyer | Afterwards | 60 | Records until one o’clock',
    ],
    [
      'Quartet No. 2 in A minor | First half | 28 | Played standing up',
      'Three small dances | First half | 14 | ',
      'Interval | Interval | 20 | The bar closes three minutes early',
      'Quintet, with Noor Halloran | Second half | 41 | The reason to come',
    ],
    [
      'Fennel Drive | Warm-up | 90 | Slow, with a lot of bass',
      'Oskar Lune | Peak | 120 | Only records, no laptop',
      'Everybody together | Closing | 150 | Until the lights go on',
    ],
    undefined,
  ],
  blocks: [
    [
      'Standing | Any place in the back half | 35 | 210',
      'Balcony | A numbered seat, a view over everybody | 48 | 60',
      'Block C | A numbered seat, from the side | 92 | 14',
      'Block A | Rows 1 to 8, an entrance of your own | 118 | 6',
    ],
    [
      'Stalls | Rows 1 to 12 | 64 | 22',
      'Balcony | Rows 1 to 4, the best sound | 52 | 9',
      'Last rows | Behind a pillar | 18 | 31',
    ],
    undefined,
    undefined,
  ],
  included: [
    ['Cloakroom', 'Ear protection', 'Tram and bus'],
    ['Cloakroom', 'A drink'],
    ['Ear protection'],
    undefined,
  ],
  'to-bring': [
    [
      'Something with your photo | The name on the ticket counts | yes',
      'A bag no larger than A4 | Larger ones cost 3 at the cloakroom | yes',
      'Ear protection for children | Free at the door, as long as there is some | no',
    ],
    [
      'The ticket | On paper or on the phone | yes',
      'A jumper | The hall is as old as the music, and as cold | no',
    ],
    [
      'Something with your photo and age | Everybody is asked | yes',
      'Water bottle, empty | You can fill it next to the bar | no',
    ],
    undefined,
  ],
};
