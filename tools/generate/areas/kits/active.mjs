/** Things to train and play with, and to go outside with. */
import { calculator, plans, slots } from '../families/choosing.mjs';
import { match, ranking, scale } from '../families/numbers.mjs';
import { checklist, tags } from '../families/reading.mjs';
import { map, scene, season, sizes } from '../families/seeing.mjs';
import { action } from '../families/telling.mjs';
import { card } from './families/card.mjs';
import { kit } from './kit.mjs';

export const ACTIVE = {
  fitness: kit(
    `
Kind* | choice | Gym; Studio; Personal training; Equipment; Online course
Sport* | choice | Strength; Yoga; Boxing; Spinning; Dance; Climbing
Open from | time | 06:00; 08:00
Open until* | time | 23:00; 21:00
Area | number m² | 1200; 140
Shortest contract* | number months | 1; 12; 0
Group size | number people | 14; 8; 25
Showers | yes | yes; no
Sauna | yes | yes; no
Childcare | yes | no; yes
Trial class free | yes | yes; no
Level | choice | Everybody; Beginners; Trained people
`,
    () => ({
      'class-schedule': slots({
        doc: 'Which classes run this week.',
        title: 'Classes this week',
        attribute: { name: 'class-times', label: 'Times of the classes' },
        rows: [
          '2026-03-10 | 07:00; 12:15; 18:30',
          '2026-03-11 | 07:00; 19:00',
          '2026-03-12 | 12:15; 18:30; 20:00',
          '2026-03-14 | 09:30; 11:00',
        ],
        empty: 'There are no classes this week',
        choose: 'Book this class',
        path: 'kits/fitness/book-a-class',
        rowDoc: 'A day, and when classes start.',
      }),
      trainer: card({
        doc: 'Who trains with you.',
        title: 'Who trains with you',
        icon: 'user',
        attribute: { name: 'trainer', label: 'Trainer' },
        columns: 'name:Name|role:Trains|text:About them',
        rows: [
          'Robin Tarn | Strength, and backs that hurt | Was a nurse before. Corrects your knees before you notice them, and never shouts.',
        ],
        empty: 'You train on your own here',
      }),
      'membership-plans': plans({
        doc: 'What each membership costs and includes.',
        title: 'Which membership?',
        per: 'a month',
        choose: 'Start with this one',
        path: 'kits/fitness',
        attribute: { name: 'memberships', label: 'Memberships' },
        rows: [
          'Mornings | 24 | You are up before the others. | Until 3 p.m.; All machines; Stop every month',
          'All day | 39 | You decide in the evening. | Any time; All machines; Two classes a week',
          'Everything | 59 | You nearly live here. | Any time; All classes; Sauna; A plan every eight weeks',
        ],
        empty: 'Pay for each visit',
      }),
      equipment: tags({
        doc: 'What there is to train with.',
        title: 'What there is to train with',
        icon: 'check',
        attribute: { name: 'training-equipment', label: 'Equipment' },
        rows: [
          'Six racks',
          'Dumbbells up to 50 kg',
          '14 rowing machines',
          'Climbing wall',
          'Mats and rollers',
          'A sledge to push',
        ],
        empty: 'You train with your own weight',
      }),
      'trial-class': action({
        doc: 'Asks for a first class without paying.',
        icon: 'calendar',
        label: 'Try a class for free',
        text: 'Bring shoes and a towel. Nobody calls you afterwards.',
        run: "this.store.send('trial-class', { wants: 'a trial class' }, this.listingId)",
        done: 'We write to you with three times to choose from',
      }),
    }),
  ),

  sports: kit(
    `
Sport* | choice | Football; Tennis; Running; Swimming; Basketball; Skiing; Badminton
Size* | size | M; S; L; XL; 5; 42
Level* | choice | Club player; Beginner; Plays every week; Competition
Made of | text | Recycled polyester; Carbon; Leather
Colour | colour | Blue; White; Orange
Weight | weight | 300 g; 1.4 kg; 430 g
Made for | choices | Hall; Grass; Clay; Snow; Water > Hall, Clay; Grass
Age group | age-range | 18; 4-12; 13-17
Can be printed | yes | yes; no
Condition | choice | New; Hardly used; Used
Price for ten | number | 22; 14
`,
    (fact) => ({
      'size-chart': sizes({
        doc: 'Which size fits, in centimetres.',
        title: 'Which size?',
        attribute: { name: 'sport-sizes', label: 'Sizes' },
        columns:
          'size:Size|chest:Chest in cm|waist:Waist in cm|height:Height in cm',
        rows: [
          'S | 86 to 92 | 72 to 78 | 165 to 172',
          'M | 93 to 100 | 79 to 86 | 173 to 180',
          'L | 101 to 108 | 87 to 94 | 181 to 187',
          'XL | 109 to 117 | 95 to 103 | 188 to 194',
        ],
        empty: 'One size fits everybody',
      }),
      'skill-level': scale({
        doc: 'For whom it is made, from the first day to a competition.',
        title: 'For which level?',
        ...fact('Level'),
        highIs: 'neither',
        levels: [
          'Beginner | Forgives a lot',
          'Plays every week | A little quicker, still easy to handle',
          'Club player | Asks for a clean technique',
          'Competition | Fast, and without mercy',
        ],
      }),
      'weather-rating': match({
        doc: 'In which weather it is good, and how good.',
        title: 'In which weather?',
        attribute: { name: 'weather-rating', label: 'Good in this weather' },
        columns: 'name:Weather|share:How good, in percent:number|text:Why',
        rows: [
          'Heat | 90 | Dries before you do',
          'Wind | 60 | Fine with something thin below',
          'Rain | 35 | Keeps off a shower, not a match',
          'Frost | 20 | Only for warming up',
        ],
        empty: 'It is made for inside',
      }),
      'team-order': fact.asks(
        calculator({
          doc: 'What shirts for a whole team cost, with names and numbers.',
          title: 'For the whole team',
          fields: [
            'players:Players:people:14:1:200:1',
            'price:Price for one:money:29:1:500:0.5',
            'print:Name and number:money:7:0:50:0.5',
            'off:Less from ten on:%:10:0:50:1',
          ],
          results: [
            'total:For the team:money',
            'each:For each:money',
            'saved:Saved:money',
          ],
          body: `const full = players * price;
const saved = players >= 10 ? full * (off / 100) : 0;
const total = full - saved + players * print;
const each = total / players;`,
          from: { field: 'price', value: 'listing.price.amount' },
          hint: 'Order one more in L. Somebody always forgets theirs.',
          other: { players: 6 },
        }),
        'Can be printed',
      ),
      'court-or-pitch-type': tags({
        doc: 'On which ground it works.',
        title: 'For which ground?',
        icon: 'check',
        attribute: { name: 'grounds', label: 'Grounds' },
        rows: ['Clay', 'Hard court', 'Hall', 'Artificial grass'],
        empty: 'It works on every ground',
      }),
    }),
  ),

  outdoor: kit(
    `
Kind* | choice | Tent; Sleeping bag; Backpack; Stove; Jacket; Boots; Climbing gear
Weight* | weight | 1.9 kg; 780 g; 14 kg
Packed size | dimensions | 45 x 16 x 16 cm; 30 x 20 x 20 cm
Sleeps* | number people | 2; 1; 5
Holds rain of | number mm | 3000; 10000
Warm down to | number °C | -4; 5; -18
Room | number l | 45; 28; 65
Made of | text | Nylon with a silicone coat; Down of ducks
Set up in | number min | 6; 2; 20
Colour | colour | Moss; Orange; Sand
Repaired | choice | Never; One patch; Zip replaced
Nights outside | number | 12; 0; 60
`,
    () => ({
      'packing-list': checklist({
        doc: 'What belongs in the backpack. To tick off on the floor of the living room.',
        title: 'What to pack',
        ticks: true,
        attribute: { name: 'packing-list', label: 'What to pack with it' },
        rows: [
          'Pegs, and two spare ones | One always stays in the ground',
          'Head torch | With a second battery',
          'Water for a day | Or a filter',
          'Something warm for the night | Even in July',
          'Plasters | Before you feel the blister',
          'Paper map | It never runs out of power',
        ],
        empty: 'It comes complete',
      }),
      'weight-breakdown': ranking({
        doc: 'Which part weighs how much, heaviest first.',
        title: 'What weighs how much',
        what: 'Part',
        measure: 'Weight',
        unit: 'g',
        attribute: { name: 'weights', label: 'Weight of the parts' },
        rows: [
          'Outer tent | 720',
          'Inner tent | 510',
          'Poles | 390',
          'Pegs and lines | 180',
          'Bag | 100',
        ],
        empty: 'It is all one piece',
      }),
      'season-rating': season({
        doc: 'In which months it keeps one warm and dry.',
        title: 'When to take it along',
        attribute: { name: 'good-months', label: 'Good in these months' },
        words: ['Not for this', 'With an extra layer', 'Good', 'Made for it'],
        rows: [
          'January | 0 | Too much snow for the poles',
          'February | 0 | Too much snow for the poles',
          'March | 1 | Nights below zero',
          'April | 2 | Rain is no problem',
          'May | 3 | Cool nights, dry inside',
          'June | 3 | Leave the outer tent open',
          'July | 3 | Two doors, a little wind',
          'August | 3 | Holds a thunderstorm',
          'September | 3 | The best month',
          'October | 2 | Storms: use all the lines',
          'November | 1 | Damp in the morning',
          'December | 0 | Stay in a hut',
        ],
        empty: 'It is good all year round',
      }),
      'route-ideas': map({
        doc: 'Where others went with it.',
        title: 'Where to go with it',
        rows: [
          'Cloud Pass | 45.1 | -30.5 | Two days, one hut in between. From June on',
          'River path to Hollowdale | 44.7 | -30.9 | Three days, flat, water everywhere',
          'Cliffs of Saint Orla | 43.9 | -31.6 | A day and a night, bring long pegs',
        ],
      }),
      capacity: scene({
        doc: 'How large it is beside a person.',
        title: 'How large is it?',
        attribute: { name: 'outside-sizes', label: 'Sizes beside a person' },
        rows: ['Set up | 230 | 115', 'Packed | 45 | 16'],
        beside: 'Somebody of 1.75 m | 50 | 175',
        empty: 'The seller hasn’t measured it',
      }),
    }),
  ),
};
