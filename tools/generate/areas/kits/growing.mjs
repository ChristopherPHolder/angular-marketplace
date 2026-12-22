/** Children, animals, and what they need. */
import { check } from '../families/asking.mjs';
import { finder } from '../families/choosing.mjs';
import { chart, goal, match, scale } from '../families/numbers.mjs';
import { checklist, facts, records } from '../families/reading.mjs';
import { player, sizes } from '../families/seeing.mjs';
import { badge } from '../families/telling.mjs';
import { figure } from './families/figure.mjs';
import { kit } from './kit.mjs';

export const GROWING = {
  baby: kit(
    `
From month* | number months | 6; 0; 12
Up to* | text | 36 months; 9 kg; 105 cm
Kind* | choice | Pram; Car seat; Cot; Clothing; Toy; Feeding; Carrier
Size | choice | 74/80; 50/56; 62/68; 86/92; One size
Made of | material-mix | Cotton 100; Beech 100; Polyester 70, Cotton 30
Washed at | number °C | 60; 40; 30
Condition* | choice | Good; New; Like new; Worn
Never in an accident | yes | yes; no
Made in | year | 2022; 2024; 2019
Folds up | yes | yes; no
Weight | weight | 7.8 kg; 0.3 kg; 14 kg
Smoke-free home | yes | yes; no
Still wished for | number | 7; 3; 12
`,
    (fact) => ({
      'age-guide': scale({
        doc: 'From which month it is made for a child.',
        title: 'For which age?',
        ...fact('From month'),
        unit: 'months and older',
        highIs: 'neither',
        levels: [
          'Newborn | Lies, sleeps, and holds on to a finger | 0',
          'Holds the head up | Looks around, and reaches for things | 3',
          'Sits | Puts everything into the mouth. No small parts | 6',
          'Walks | Pulls, pushes and climbs | 12',
          'Runs | Wants to do it alone | 24',
        ],
        empty: 'The seller hasn’t said for which age it is',
      }),
      'safety-certificate': badge({
        doc: 'Which safety tests it passed.',
        title: 'Tested for safety',
        attribute: { name: 'baby-safety', label: 'Safety tests' },
        columns: 'name:Test|text:What that means|by:Tested by',
        rows: [
          'No parts to swallow | Nothing comes off that fits into a small mouth | Orrin Test House',
          'Nothing harmful inside | No lead, no softeners, no strong dyes | Orrin Test House',
          'Stands firmly | Doesn’t tip over on a slope of 12 degrees | Lumenary Labs',
        ],
        empty: 'The seller hasn’t said how it was tested',
      }),
      'gift-registry': goal({
        doc: 'How many wishes on the list somebody has already fulfilled.',
        title: 'The wish list for the baby',
        ...fact('Still wished for'),
        target: 12,
        unit: 'wishes',
        reached: 'fulfilled',
        open: 'still open',
        empty: 'It is on nobody’s list yet',
      }),
      'size-by-age': sizes({
        doc: 'Which size fits at which age, by length and weight.',
        title: 'Which size at which age?',
        columns: 'size:Size|age:Age|length:Length in cm|weight:Weight in kg',
        rows: [
          '50/56 | Newborn | 45 to 56 | 3 to 4.5',
          '62/68 | 3 to 6 months | 57 to 68 | 5 to 8',
          '74/80 | 6 to 12 months | 69 to 80 | 8 to 11',
          '86/92 | 1 to 2 years | 81 to 92 | 11 to 14',
          '98/104 | 3 to 4 years | 93 to 104 | 14 to 18',
        ],
      }),
      'recall-check': check({
        doc: 'Whether the maker has called a batch back.',
        title: 'Was it called back?',
        ask: 'Batch number on the label',
        attribute: { name: 'recalled', label: 'Batches called back' },
        columns: 'name:Batch|note:Why',
        rows: [
          'KB-2207 | A buckle can open. The maker sends a new one, free of charge.',
          'KB-2208 | A buckle can open. The maker sends a new one, free of charge.',
        ],
        examples: ['KB-2207', 'KB-2208'],
        isBad: true,
        fits: 'Stop using {answer}.',
        fails: 'Nothing is known against {answer}.',
        empty: 'Nothing of this maker was ever called back',
      }),
    }),
  ),

  toys: kit(
    `
From age* | number years | 4; 8; 1; 12
Kind* | choice | Building; Board game; Doll; Vehicle; Puzzle; Outdoor; Cuddly toy
Pieces* | number | 480; 1000; 1
Pieces missing | number | 3; 0
Players | text | 1; 2 to 4
Batteries | choice | None; AA; Built in
Loud | yes | no; yes
Condition* | choice | Good; New; Like new; Loved
Box | choice | There; Torn; Missing
Made of | choice | Wood; Plastic; Cardboard; Fabric
Out of production since | year | 2016; 2003
`,
    (fact) => ({
      'age-guide': scale({
        doc: 'From which age it is fun, and safe.',
        title: 'For which age?',
        ...fact('From age'),
        unit: 'years and older',
        highIs: 'neither',
        levels: [
          'Babies and toddlers | Large parts that can go into the mouth | 0',
          'Nursery | Short attention, large hands | 3',
          'School | Reads the rules alone | 6',
          'Older children | Patience for a whole afternoon | 9',
          'Teenagers and grown-ups | Small parts, long rules | 13',
        ],
        empty: 'The seller hasn’t said for which age it is',
      }),
      'piece-count': figure({
        doc: 'How many pieces it has, beside others like it.',
        title: 'Pieces',
        value: "numberIn(listing.attributes['pieces'])",
        with: "attributes: { pieces: 480, 'usual-pieces': 320 }",
        expected: 480,
        unit: 'pieces',
        beside: {
          label: 'Most sets for this age',
          attribute: {
            name: 'usual-pieces',
            label: 'Pieces in most sets for this age',
            type: 'number',
          },
          example: 320,
        },
        asks: [fact.all('Pieces')],
        empty: 'The seller hasn’t counted the pieces',
      }),
      'play-video': player({
        doc: 'Children play with it.',
        title: 'How one plays with it',
        attribute: { name: 'play-videos', label: 'Videos of it' },
        rows: [
          'Two children build the harbour | /demo/tour.mp4 | 1:48',
          'The crane lifts a ship | /demo/tour.mp4 | 0:32',
        ],
        empty: 'There is no video of it yet',
      }),
      'completeness-check': checklist({
        doc: 'What is there and what got lost under a sofa.',
        title: 'Is everything there?',
        attribute: { name: 'completeness', label: 'What is there' },
        columns: 'name:What|there:There:yes|text:Note',
        rows: [
          'All large parts | yes | Counted twice',
          'Small parts | no | Three grey ones are missing, none you see',
          'Figures | yes | All four, with hats',
          'Guide | yes | With a coffee stain',
          'Stickers | no | Were never put on, and are gone',
        ],
        empty: 'The seller hasn’t counted the parts',
      }),
      'safety-marks': badge({
        doc: 'Which marks it carries, and what they promise.',
        title: 'Safety marks',
        attribute: { name: 'toy-safety', label: 'Safety marks' },
        rows: [
          'CE mark | Meets the rules for toys in the EU',
          'Not under 3 years | Has parts that can be swallowed',
          'Water-based paint | Nothing comes off when somebody chews on it',
        ],
        empty: 'The seller hasn’t found any marks on it',
      }),
    }),
  ),

  pets: kit(
    `
Animal* | choice | Dog; Cat; Rabbit; Bird; Horse; Fish; Reptile
Breed* | text | Harbour terrier; European shorthair; Mixed breed
Born on* | date | 2024-05-18; 2019-09-01; 2026-01-12
Sex* | choice | Female; Male
Neutered | yes | yes; no
Weight | number kg | 8.4; 4.1; 27
Vaccinated | yes | yes; no
Microchip | yes | yes; no
Used to children | choice | Yes; From school age; No
Used to cats | yes | yes; no
Can stay alone for | number h | 4; 0; 8
Walks a day | number min | 90; 0; 150
Comes from | choice | Breeder; Shelter; Family
`,
    () => ({
      'breed-profile': match({
        doc: 'What this breed is like to live with.',
        title: 'What they are like',
        attribute: { name: 'breed-profile', label: 'What the breed is like' },
        rows: [
          'Energy | 85 | Needs an hour and a half outside, also in the rain',
          'Learns quickly | 90 | And gets bored just as quickly',
          'Easy to groom | 70 | A brush once a week',
          'Quiet | 35 | Tells you about every postman',
          'Easy with guests | 80 | Everybody is a friend after a minute',
        ],
        verdicts: [
          'For people with experience',
          'Easy with some practice',
          'Easy for everybody',
        ],
        empty: 'Nobody has described the breed yet',
      }),
      'health-tests': records({
        doc: 'Which tests a vet did, and what came out.',
        title: 'Seen by a vet',
        attribute: { name: 'health-tests', label: 'Health tests' },
        columns: 'day:Day:day|test:Test|result:Result|by:Vet',
        rows: [
          '2026-02-20 | General check | Healthy, good weight | Dr. Halloran',
          '2025-12-04 | Hips, by X-ray | Free | Lindenau Animal Clinic',
          '2025-06-11 | Vaccination, second | Next one in June 2026 | Dr. Halloran',
          '2025-06-11 | Eyes | Clear | Dr. Halloran',
        ],
        empty: 'Ask for the vet’s papers',
        rowDoc: 'One visit to the vet.',
      }),
      parents: records({
        doc: 'Mother and father, and whether one can meet them.',
        title: 'Mother and father',
        attribute: { name: 'parents', label: 'Parents' },
        columns:
          'name:Name|who:Who|like:What they are like|meet:You can meet them:yes',
        rows: [
          'Juniper | Mother, 5 years | Calm, sleeps on the stairs | yes',
          'Captain | Father, 4 years | Lives on a boat, loves everybody | no',
        ],
        empty: 'Nobody knows the parents',
        rowDoc: 'One of the parents.',
      }),
      temperament: match({
        doc: 'How this very animal reacts, tried out by who knows it.',
        title: 'This one in person',
        attribute: { name: 'temperament', label: 'Temperament' },
        rows: [
          'With children | 90 | Lets them pull an ear, and walks away when it is enough',
          'With other dogs | 75 | Friendly, but not when there is food',
          'On the lead | 60 | Still pulls towards ducks',
          'Alone at home | 70 | Four hours, with a toy',
        ],
        verdicts: ['Needs a calm home', 'Easy most of the time', 'Easy-going'],
        empty: 'Ask who lives with them now',
      }),
      'adoption-check': finder({
        doc: 'Honest questions before somebody takes an animal home.',
        title: 'Are you ready for them?',
        questions: [
          'How long would they be alone a day? | More than six hours; About four hours; Hardly ever',
          'Who takes them out in the rain? | Nobody likes to; We take turns; I do, every day',
          'Have you lived with animals? | Never; As a child; For years',
        ],
        advice: [
          'Wait a little | Walk a dog from the shelter for some weeks first.',
          'It could work | Talk about it with everybody at home, and visit them twice.',
          'They would be lucky | Write to them. A visit says more than any form.',
        ],
        path: 'kits/pets',
        linkLabel: 'Apply for an adoption',
      }),
      'microchip-check': check({
        doc: 'Whether the chip belongs to this animal and nobody misses it.',
        title: 'Check the chip',
        ask: 'Number of the chip, 15 digits',
        attribute: { name: 'chips', label: 'Chip numbers' },
        columns: 'name:Number|note:What the register says',
        rows: [
          '040096100123456 | Registered to the seller in May 2024. Not reported missing.',
        ],
        examples: ['040096100123456'],
        fits: '{answer} belongs to this animal.',
        fails: '{answer} isn’t their number. Ask the seller, and tell us.',
        empty: 'They have no chip yet',
      }),
    }),
  ),

  livestock: kit(
    `
Animal* | choice | Dairy cow; Beef cattle; Sheep; Goat; Pig; Hen; Horse
Breed* | text | Brown Alpine; Blackface; Spotted Marsh pig
Born on* | date | 2022-02-14; 2025-03-30
Sex | choice | Female; Male; Castrated
Weight* | number kg | 640; 72; 810
Heads in the lot* | number | 1; 24; 200
Ear tag | text | AT 512 044 117; DE 09 331 2207
In calf | choice | Yes; No; Not checked
Next birth | date | 2026-05-20; 2026-04-02
Milk a year | number kg | 8400; 0; 640
Fed with | choices | Grass; Hay; Silage; Grain > Grass, Hay; Silage, Grain
Organic farm | yes | yes; no
Free of disease | tags | BVD, IBR; Scrapie
`,
    () => ({
      pedigree: records({
        doc: 'Three generations, with what they were known for.',
        title: 'Pedigree',
        attribute: { name: 'pedigree', label: 'Pedigree' },
        columns: 'name:Name|who:Who|value:Breeding value:number|note:Known for',
        rows: [
          'Beacon | Father | 118 | Easy births',
          'Alma | Mother | 112 | 9,100 kg in her best year',
          'Harbour King | Father’s father | 121 | Good feet',
          'Linde | Mother’s mother | 109 | Eleven calves',
        ],
        empty: 'There is no pedigree',
        rowDoc: 'One ancestor.',
      }),
      'performance-records': chart({
        doc: 'What was measured every year.',
        title: 'Milk by year',
        measure: 'Milk',
        axis: 'Year',
        unit: 'kg',
        attribute: { name: 'milk-by-year', label: 'Milk by year' },
        rows: ['2022 | 6900', '2023 | 7800', '2024 | 8650', '2025 | 8400'],
        empty: 'Nothing was measured yet',
      }),
      'vet-check': badge({
        doc: 'What a vet confirmed before the sale.',
        title: 'Checked by a vet',
        attribute: { name: 'vet-checks', label: 'Checked by a vet' },
        columns: 'name:What|text:Result|by:Vet|day:Day:day',
        rows: [
          'Fit for transport | Walks freely, no fever | Dr. Tarrant | 2026-03-02',
          'Free of BVD | Ear notch, negative | Lab Westbrook | 2026-02-18',
          'Udder | All four quarters healthy | Dr. Tarrant | 2026-03-02',
        ],
        empty: 'No vet has seen the animals yet',
      }),
      'movement-video': player({
        doc: 'How they walk, from the side and from behind.',
        title: 'Watch them walk',
        attribute: { name: 'movement-videos', label: 'Videos of them walking' },
        rows: [
          'Walking, from the side | /demo/tour.mp4 | 0:24',
          'Walking, from behind | /demo/tour.mp4 | 0:20',
          'With the herd | /demo/tour.mp4 | 1:05',
        ],
        empty: 'There is no video yet. Come and see them',
      }),
      'herd-details': facts({
        doc: 'How the animals live today.',
        title: 'Where they come from',
        attribute: { name: 'herd', label: 'Herd' },
        rows: [
          'Herd | 62 cows, all born here',
          'Housing | Open barn, outside from April to October',
          'Milked | By robot, 2.7 times a day',
          'Horns | Without, by breeding',
          'Transport | The buyer’s, or 1.20 a kilometre',
        ],
        empty: 'The seller hasn’t described the herd',
      }),
    }),
  ),
};
