/** Things for the house, the workshop and the garden. */
import { check } from '../families/asking.mjs';
import {
  builder,
  calculator,
  finder,
  picker,
  plans,
} from '../families/choosing.mjs';
import { collection } from '../families/collection.mjs';
import { chart, match, scale } from '../families/numbers.mjs';
import { facts, steps, tags } from '../families/reading.mjs';
import { drawing, pictures, scene, season } from '../families/seeing.mjs';
import { form } from '../families/asking.mjs';
import { action, badge } from '../families/telling.mjs';
import { kit } from './kit.mjs';

export const LIVING = {
  furniture: kit(
    `
Kind* | choice | Table; Chair; Sofa; Shelf; Bed; Cupboard; Desk
Width* | number cm | 180; 45; 220
Depth* | number cm | 90; 52; 95
Height* | number cm | 75; 82; 210
Material* | choice | Oak; Walnut; Beech; Steel; Fabric; Leather; Chipboard
Surface | choice | Oiled; Lacquered; Raw; Painted
Colour | colour | Natural; White; Dark green
Style | choice | Scandinavian; Industrial; Country; Classic; Mid-century
Carries | number kg | 120; 150; 40
Weight | weight | 46 kg; 6 kg; 78 kg
Comes | choice | In parts; Assembled; Folded
Condition | choice | Like new; New; Marks from use; To be restored
Smoke-free home | yes | yes; no
Extends to | number cm | 260; 0
`,
    () => ({
      'room-preview': scene({
        doc: 'How large it is beside a grown-up and a door.',
        title: 'How large it is in a room',
        attribute: { name: 'measured', label: 'Measured' },
        rows: ['As it stands | 180 | 75', 'Pulled out | 260 | 75'],
        empty: 'The seller hasn’t measured it',
      }),
      'dimensions-drawing': drawing({
        doc: 'Every measure, right where it belongs.',
        title: 'Measures',
        attribute: { name: 'measure-points', label: 'Measures' },
        rows: [
          'Top | 48 | 34 | 180 × 90 cm, 2.8 cm thick.',
          'Below the frame | 50 | 56 | 63 cm of room for knees.',
          'Between the legs | 50 | 78 | 154 cm, so three chairs fit.',
        ],
        empty: 'The seller hasn’t measured it',
      }),
      'material-samples': form({
        doc: 'Sends pieces of the material home, to be touched.',
        title: 'Touch it first',
        text: 'Up to five small pieces, free of charge. Hold them against your floor in the evening light.',
        fields: [
          'materials:Which ones?:text!',
          'name:Your name:text!',
          'address:Where to:long-text!',
        ],
        submit: 'Send me samples',
        done: 'The samples are on their way, in an envelope',
      }),
      assembly: steps({
        doc: 'How it goes together, and how many people that takes.',
        title: 'Put it together',
        attribute: { name: 'assembly', label: 'Putting it together' },
        rows: [
          'Make room | Two metres around it, and a blanket on the floor.',
          'Legs first | Eight screws with the key from the bag. Hand-tight only.',
          'Turn it over | Two people. Don’t lift it by the top.',
          'Tighten everything | And once more after four weeks: wood moves.',
        ],
        empty: 'There is a guide in the box',
      }),
      'delivery-access-check': check({
        doc: 'Whether it gets through the door and up the stairs.',
        title: 'Does it get to its place?',
        ask: 'What does it have to get through?',
        attribute: { name: 'gets-through', label: 'What it gets through' },
        columns: 'name:Way|note:How',
        rows: [
          'Door of 80 cm | On its side, without the legs.',
          'Door of 70 cm | Only the top on its own.',
          'Spiral stairs | Yes, but plan half an hour.',
          'Lift for four people | The legs yes. The top goes by the stairs.',
        ],
        examples: ['door of 80', 'spiral stairs', 'lift'],
        fits: 'Yes, it gets through “{answer}”.',
        fails:
          'Nobody has tried “{answer}”. Measure the longest side, and ask.',
      }),
      'matching-pieces': collection({
        entity: 'listing',
        doc: 'What goes with it, from everybody who sells here.',
        title: 'Goes well with it',
        empty: 'We found nothing that goes with it yet',
        sort: '-publishedAt',
        filters: "status: 'live'",
        count: 6,
      }),
    }),
  ),

  'home-decor': kit(
    `
Kind* | choice | Picture; Lamp; Rug; Vase; Cushion; Curtain; Mirror
Width* | number cm | 70; 30; 200
Height* | number cm | 100; 45; 300
Colour* | colour | Sand; Rust; Deep green
Material* | choice | Paper; Glass; Wool; Cotton; Ceramic; Brass
Style | choice | Scandinavian; Boho; Modern; Country
Room | choices | Living room; Bedroom; Bathroom; Hall; Kitchen > Living room, Hall; Bedroom
Handmade | yes | yes; no
Can be washed | yes | no; yes
Frame included | yes | yes; no
`,
    () => ({
      'room-scene': pictures({
        doc: 'How it looks in rooms where people live.',
        title: 'In other people’s homes',
        attribute: { name: 'room-pictures', label: 'Pictures of rooms' },
        rows: [
          'drawn:chair:28:0 | Above a sofa in a flat in Lindenau',
          'drawn:lamp:40:0 | In a narrow hall, with a lamp above it',
          'drawn:frame:200:0 | Leaning on a chest of drawers',
        ],
        empty: 'Nobody has shown it in a room yet',
      }),
      'colour-match': match({
        doc: 'Which colours it goes with.',
        title: 'Does it go with yours?',
        attribute: { name: 'colour-matches', label: 'Colours it goes with' },
        rows: [
          'White and cream walls | 95 | It brings warmth into the room',
          'Grey sofa | 85 | A calm contrast',
          'Dark wood | 70 | Works with enough light',
          'Bright red | 30 | They fight for attention',
        ],
        verdicts: [
          'Has a will of its own',
          'Easy to combine',
          'Goes with everything',
        ],
      }),
      'set-builder': builder({
        doc: 'A wall or a corner put together from pieces that fit.',
        title: 'Make a set of it',
        rows: [
          'Second piece | None | 0',
          'Second piece | The same in small | 35',
          'Second piece | A quiet one beside it | 42',
          'Frame | Without | 0',
          'Frame | Oak | 48',
          'Frame | Black metal | 39',
          'Hanging | By yourself | 0',
          'Hanging | Rail and hooks | 24',
        ],
        fromPrice: true,
        send: {
          what: 'set-builder',
          label: 'Ask for this set',
          done: 'The seller puts it together, and answers with a price.',
        },
      }),
      'size-on-the-wall': scene({
        doc: 'How large it hangs above a sofa.',
        title: 'How large on your wall?',
        attribute: { name: 'sizes-on-the-wall', label: 'Sizes on the wall' },
        rows: ['This one | 70 | 100', 'With the frame | 76 | 106'],
        beside: 'A sofa for three | 210 | 85',
        empty: 'The seller hasn’t measured it',
      }),
    }),
  ),

  garden: kit(
    `
Kind* | choice | Shrub; Tree; Perennial; Bulb; Vegetable; Herb; House plant
Botanical name | text | Lavandula angustifolia; Malus domestica; Hosta sieboldiana
Light* | choice | Full sun; Half shade; Shade
Water* | choice | Little; Now and then; A lot
Coldest night survived* | number °C | -23; 5; -34
Grows to | number cm | 60; 400; 45
Grows wide to | number cm | 50; 300; 80
Flowers | choices | Spring; Summer; Autumn; Never > Summer, Autumn; Spring
Soil | choice | Sandy; Loamy; Rich; Any
Pot size | number l | 2; 15; 0.5
Good for bees | yes | yes; no
Poisonous to pets | yes | no; yes
Edible | yes | no; yes
`,
    (fact) => ({
      'hardiness-zone': scale({
        doc: 'Which frost it survives outside.',
        title: 'Which winter does it survive?',
        ...fact('Coldest night survived'),
        unit: '°C',
        highIs: 'bad',
        levels: [
          'The coldest valleys | Stays outside everywhere, without cover | -40',
          'Hard winters | Stays outside. Cover it in the first year | -28',
          'Mild winters | Fine in towns and by the sea, with leaves on its feet | -17',
          'Almost no frost | Bring the pot inside in November | -6',
          'Never below zero | A plant for the window sill | 1',
        ],
        empty: 'The seller hasn’t said how much frost it survives',
      }),
      'planting-calendar': season({
        doc: 'When to plant, cut and leave it alone.',
        title: 'Its year',
        attribute: { name: 'plant-year', label: 'Its year' },
        words: ['Leave it alone', 'A little care', 'Good', 'Plant it now'],
        rows: [
          'January | 0 | Sleeps',
          'February | 1 | Look for broken twigs',
          'March | 2 | Cut it back by a third',
          'April | 3 | Best time to plant',
          'May | 3 | Plant, and water every other day',
          'June | 1 | Starts to flower',
          'July | 1 | In full flower, water only the roots',
          'August | 2 | Cut off what is over',
          'September | 3 | The second chance to plant',
          'October | 2 | Last days to plant',
          'November | 1 | Leaves on its feet',
          'December | 0 | Sleeps',
        ],
        empty: 'The seller hasn’t written down its year',
      }),
      'light-and-water': facts({
        doc: 'Where it wants to stand, and how often it is thirsty.',
        title: 'Light and water',
        attribute: { name: 'plant-care', label: 'Light and water' },
        rows: [
          'Place | At least six hours of sun',
          'Water in summer | Once a week, a can at a time',
          'Water in winter | Not at all',
          'Food | A handful of compost in March',
          'Doesn’t like | Wet feet',
        ],
        empty: 'The seller hasn’t said what it needs',
      }),
      'grown-size': scene({
        doc: 'How large it is today and in five years, beside a grown-up.',
        title: 'How large it gets',
        attribute: { name: 'growth', label: 'Size over the years' },
        rows: [
          'When it arrives | 18 | 20',
          'In two years | 35 | 45',
          'Fully grown | 50 | 60',
        ],
        empty: 'The seller hasn’t said how large it gets',
      }),
      'pot-match': finder({
        doc: 'Finds a pot from place, plant and how often one waters.',
        title: 'Which pot does it need?',
        questions: [
          'Where will it stand? | On a window sill; On a balcony; On the ground outside',
          'How large is it now? | Smaller than a hand; Up to the knee; Larger',
          'How often do you water? | Every day; Once a week; When I think of it',
        ],
        advice: [
          'A clay pot of 14 cm | Dries quickly, which most roots like. Put a saucer below it.',
          'A pot of 24 cm with a hole | Room for a year, and still light enough to move.',
          'A tub of 40 cm with a reservoir | Forgives you a week of holiday.',
        ],
        path: 'kits/garden',
        linkLabel: 'Plan the whole bed',
      }),
    }),
  ),

  'building-materials': kit(
    `
Kind* | choice | Brick; Timber; Insulation; Tile; Cement; Panel; Pipe
Covers* | number m² | 1.44; 0.5; 12.5
Pieces in a pack* | number | 8; 480; 1
Length | number mm | 1200; 240; 3000
Width | number mm | 600; 115; 100
Thickness* | number mm | 140; 71; 12.5
Fire class | choice | A1; A2; B; C; D; E
Insulates with | number W/mK | 0.035; 0.5; 0.13
Weight of a pack | number kg | 9.6; 1250; 25
For outside | yes | yes; no
Lies in | text | Eastmere yard; On the building site
Left over from a project | yes | no; yes
`,
    (fact) => ({
      'quantity-calculator': fact.asks(
        calculator({
          doc: 'How many packs a wall, floor or roof takes.',
          title: 'How much do you need?',
          fields: [
            'length:Length:m:8.5:0.5:100:0.1',
            'height:Height or width:m:2.6:0.5:50:0.1',
            'openings:Doors and windows:m²:3.2:0:100:0.1',
            'waste:For cutting:%:8:0:30:1',
            'covers:One pack covers:m²:1.44:0.1:50:0.01',
            'price:Price of a pack:money:21.9:0.5:2000:0.1',
          ],
          results: ['packs:Packs:packs', 'area:Area:m²', 'total:Price:money'],
          body: `const area = Math.max(0, Math.round((length * height - openings) * 100) / 100);
const packs = Math.ceil((area * (1 + waste / 100)) / covers);
const total = packs * price;`,
          from: fact.start('Covers', 'covers'),
          hint: 'Order one pack more than you think. Two batches never look the same.',
          other: { length: 12 },
        }),
        'Covers',
      ),
      'technical-sheet': facts({
        doc: 'The numbers an engineer asks for.',
        title: 'Technical sheet',
        attribute: { name: 'technical-values', label: 'Technical values' },
        columns: 'name:Value|value:Measured|note:By',
        rows: [
          'Thermal conductivity | 0.035 W/mK | EN 13162',
          'Fire class | A1, doesn’t burn | EN 13501-1',
          'Density | 38 kg/m³ | EN 1602',
          'Lets vapour through | µ = 1 | EN 12086',
          'Swallows sound | 5 kPa·s/m² | EN 29053',
        ],
        empty: 'The seller hasn’t given the technical values',
      }),
      'pallet-prices': plans({
        doc: 'What a whole pallet saves.',
        title: 'Cheaper by the pallet',
        per: 'a pack',
        choose: 'Ask for this quantity',
        path: 'kits/building-materials/request-a-bulk-quote',
        rows: [
          'Single packs | 21.9 | You repair something. | From 1 pack; Take it with you',
          'A pallet | 18.4 | You insulate a floor. | 24 packs; Brought to the kerb',
          'A truck | 15.9 | You build a house. | From 10 pallets; Brought to the kerb; Unloaded by crane',
        ],
      }),
      'unloading-options': picker({
        doc: 'How it gets off the truck.',
        title: 'How do we unload it?',
        rows: [
          'You unload | By hand, 15 minutes are free',
          'Tail lift | Down to the kerb, for up to 1,000 kg',
          'Forklift on the truck | Up to 30 m from the street',
          'Crane | Up to the second floor. Needs a parking ban',
        ],
        path: 'kits/building-materials/request-a-bulk-quote',
        next: 'Ask for a price with this',
      }),
      'sample-order': action({
        doc: 'Sends a small piece to look at.',
        icon: 'package',
        label: 'Send me a piece',
        text: 'A piece of 10 × 10 cm, so you can hold it against the wall. It costs nothing.',
        run: "this.store.send('sample-order', { wants: 'sample' }, this.listingId)",
        done: 'A piece is on its way',
      }),
    }),
  ),

  tools: kit(
    `
Kind* | choice | Drill; Saw; Sander; Grinder; Planer; Measuring; Hand tool
Powered by* | choice | Battery; Mains; Air; Petrol; Hand
Battery* | choice | 18 V; 12 V; 36 V; None
Power | number W | 750; 1400; 0
Turns a minute | number | 2000; 11000; 550
Torque* | number Nm | 62; 30; 135
Holds | text | 1.5 to 13 mm; Discs of 125 mm
Weight | weight | 1.7 kg; 2.4 kg; 5.8 kg
Case included | yes | yes; no
Brushless | yes | yes; no
Condition | choice | Used; New; Like new; For repair
For hire, a day | number | 14; 28; 0
`,
    (fact) => ({
      'battery-platform': tags({
        doc: 'Which other tools take the same battery.',
        title: 'One battery for all of these',
        attribute: { name: 'same-battery', label: 'Takes the same battery' },
        rows: [
          'Circular saw 165 mm',
          'Angle grinder 125 mm',
          'Impact driver',
          'Jigsaw',
          'Site lamp',
          'Leaf blower',
          'Vacuum cleaner',
        ],
        empty: 'The battery fits only this one',
      }),
      'accessory-fit': check({
        doc: 'Which bits, discs and blades fit.',
        title: 'Does yours fit?',
        ask: 'Bit, disc or blade',
        attribute: { name: 'accessories', label: 'Accessories that fit' },
        columns: 'name:Accessory|note:What to know',
        rows: [
          'Drill bit 1.5 to 13 mm | Any with a round or six-sided shank.',
          'Screwdriver bit 1/4 inch | Directly, without the chuck.',
          'Hole saw up to 68 mm | In wood, slowly.',
          'Mixing paddle | Only for paint, not for mortar.',
        ],
        examples: ['drill bit', 'hole saw'],
        fits: 'Yes, “{answer}” fits.',
        fails: '“{answer}” doesn’t fit, or nobody has tried it.',
      }),
      'hire-option': fact.asks(
        calculator({
          doc: 'Whether hiring it is cheaper than buying.',
          title: 'Hire it or buy it?',
          fields: [
            'jobs:Days you need it a year:days:3:1:200:1',
            'daily:Hiring it for a day:money:14:1:500:1',
            'price:Buying it:money:180:5:10000:5',
            'years:It will last:years:8:1:25:1',
          ],
          results: [
            'hiring:Hiring, a year:money',
            'buying:Buying, a year:money',
            'even:Buying pays from:days a year',
          ],
          body: `const hiring = jobs * daily;
const buying = price / years;
const even = Math.ceil(buying / daily);`,
          from: fact.start('For hire, a day', 'daily'),
          other: { jobs: 20 },
        }),
        'For hire, a day',
      ),
      'safety-class': badge({
        doc: 'What it was tested for, and what to wear.',
        title: 'Safety',
        attribute: { name: 'safety', label: 'Safety' },
        rows: [
          'Double insulated | Two layers between you and the current. No earth needed',
          'Stops when it jams | The clutch lets go before your wrist does',
          'Wear glasses | And ear protection from half an hour on',
        ],
        empty: 'The seller hasn’t said how it was tested',
      }),
      'torque-chart': chart({
        doc: 'How strongly it turns at which speed.',
        title: 'Strength at every speed',
        measure: 'Torque',
        axis: 'Turns a minute',
        unit: 'Nm',
        attribute: { name: 'torque-curve', label: 'Torque by speed' },
        rows: [
          '200 | 62',
          '400 | 60',
          '800 | 48',
          '1200 | 33',
          '1600 | 21',
          '2000 | 12',
        ],
        empty: 'Nobody has measured it',
      }),
    }),
  ),

  'office-supplies': kit(
    `
Kind* | choice | Paper; Pens; Ink; Folders; Labels; Furniture
Article number | text | OF-20118; OF-7741
In a pack* | number | 500; 12; 1
Price of a piece | number | 0.01; 0.85; 24
Format | choice | A4; A5; A3; Letter
Colour | colour | White; Blue; Black
Recycled* | yes | yes; no
Fits printers | text | Orrin LX 400 series; Any laser printer
Lasts for | number pages | 2600; 0; 9000
Delivered in | number days | 1; 3
`,
    () => ({
      'pack-sizes': picker({
        doc: 'One pack, a box or a pallet.',
        title: 'How many?',
        attribute: { name: 'pack-sizes', label: 'Pack sizes' },
        rows: [
          'One pack | 500 sheets',
          'A box | 5 packs, 2,500 sheets',
          'Four boxes | A year for an office of ten',
          'A pallet | 200 packs, brought to your storage',
        ],
        empty: 'It comes in one size',
        path: 'kits/office-supplies',
        next: 'Order this many',
      }),
      'printer-match': check({
        doc: 'Whether it works in a printer.',
        title: 'Does it fit your printer?',
        ask: 'Name of your printer',
        attribute: { name: 'printers', label: 'Printers it fits' },
        columns: 'name:Printer|note:What to know',
        rows: [
          'Orrin LX 410 | Fits. About 2,600 pages.',
          'Orrin LX 420 dn | Fits. About 2,600 pages.',
          'Kestrel Print 8 | Fits after the update of 2024.',
        ],
        examples: ['LX 410', 'Kestrel Print 8'],
        fits: 'Yes, it fits the {answer}.',
        fails: 'It isn’t made for “{answer}”.',
      }),
      'bulk-discount': calculator({
        doc: 'What a pack costs when somebody takes more of them.',
        title: 'More for less',
        fields: [
          'packs:Packs:packs:10:1:400:1',
          'price:Price of one:money:5.4:0.1:1000:0.1',
        ],
        results: [
          'each:One of them then costs:money',
          'total:Together:money',
          'saved:You save:money',
        ],
        how: 'From 5 packs on 5 % less, from 20 on 12 %, from 100 on 20 %.',
        body: `const less = packs >= 100 ? 20 : packs >= 20 ? 12 : packs >= 5 ? 5 : 0;
const each = price * (1 - less / 100);
const total = each * packs;
const saved = price * packs - total;`,
        from: { field: 'price', value: 'listing.price.amount' },
        other: { packs: 40 },
      }),
      'reorder-reminder': form({
        doc: 'Reminds somebody before it runs out.',
        title: 'Remind me before it runs out',
        text: 'Tell us how fast you use it. We write a week before the last pack.',
        fields: [
          'packs:Packs a month:number!',
          'left:Packs you still have:number!',
          'email:E-mail:email!',
        ],
        submit: 'Remind me',
        done: 'We write to you in time',
      }),
    }),
  ),
};
