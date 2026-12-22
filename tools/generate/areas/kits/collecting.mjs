/** Things people collect, make by hand and give away. */
import { form } from '../families/asking.mjs';
import {
  builder,
  calculator,
  days,
  finder,
  picker,
} from '../families/choosing.mjs';
import { chart, ranking, scale } from '../families/numbers.mjs';
import { checklist, facts, records, steps } from '../families/reading.mjs';
import {
  drawing,
  map,
  pictures,
  scene,
  season,
  turn,
} from '../families/seeing.mjs';
import { badge } from '../families/telling.mjs';
import { card } from './families/card.mjs';
import { figure } from './families/figure.mjs';
import { kit } from './kit.mjs';

export const COLLECTING = {
  art: kit(
    `
Artist* | text | Oona Fairwind; Piet Lantern; Unknown
Made in* | year | 2019; 1962; 2024
Technique* | choice | Oil on canvas; Watercolour; Print; Photograph; Drawing; Sculpture; Mixed
Width* | number cm | 80; 30; 150
Height* | number cm | 60; 42; 200
Signed | choice | On the back; On the front; Not signed
Copies made | number | 1; 50; 250
Number of this one | text | 1 of 1; 12 of 50
Framed | yes | yes; no
Style | choice | Abstract; Landscape; Portrait; Still life; Street
Condition | choice | Perfect; Small marks; Restored
Weight | weight | 3.2 kg; 0.2 kg; 14 kg
`,
    () => ({
      'artist-profile': card({
        doc: 'Who made it.',
        title: 'Who made it',
        icon: 'user',
        attribute: { name: 'about-the-artist', label: 'About the artist' },
        columns: 'name:Name|role:Works with|text:About them',
        rows: [
          'Oona Fairwind | Oil, salt and a palette knife | Born in Rivermouth in 1981. Paints outside until the paint freezes. Shown in Westbrook, Lindenau and three lighthouses.',
        ],
        empty: 'The seller hasn’t said anything about the artist',
      }),
      provenance: records({
        doc: 'Every owner from the studio until today.',
        title: 'Where it has been',
        attribute: { name: 'provenance', label: 'Owners until today' },
        columns: 'year:Year|owner:Owner|proof:Proof',
        rows: [
          '2019 | Studio of the artist | Photograph with the artist',
          '2020 | Gallery Copper Row, Westbrook | Invoice',
          '2021 | Private collection, Lindenau | Invoice and letter',
        ],
        empty: 'The seller hasn’t said where it has been',
        rowDoc: 'Somebody who owned it.',
      }),
      'view-on-your-wall': scene({
        doc: 'How large it hangs above a sofa.',
        title: 'On your wall',
        attribute: { name: 'wall-sizes', label: 'Sizes on the wall' },
        rows: ['The picture | 80 | 60', 'With its frame | 88 | 68'],
        beside: 'A sofa for three | 210 | 85',
        empty: 'The seller hasn’t measured it',
      }),
      'edition-details': facts({
        doc: 'How many there are, and which one this is.',
        title: 'The edition',
        attribute: { name: 'edition', label: 'Edition' },
        rows: [
          'Printed | 50, and 5 for the artist',
          'This one | Number 12',
          'Paper | Cotton, 310 g',
          'Printed by | Studio Lantern, Eastmere',
          'Plates | Destroyed in 2020',
        ],
        empty: 'It exists only once',
      }),
      certificate: badge({
        doc: 'Who confirms that it is by this artist.',
        title: 'Certificate',
        icon: 'check',
        attribute: { name: 'art-certificates', label: 'Certificates' },
        columns: 'name:What|text:What it says|by:Signed by|day:Day:day',
        rows: [
          'By the artist’s own hand | Signed, with a photograph of the work | Oona Fairwind | 2019-10-04',
          'In the catalogue of works | Number 212 | Gallery Copper Row | 2020-01-15',
        ],
        empty: 'It comes without a certificate',
      }),
      'framing-options': builder({
        doc: 'Frame, glass and a hook, with the price of each.',
        title: 'Have it framed',
        rows: [
          'Frame | None | 0',
          'Frame | Oak, thin | 140',
          'Frame | Black, with a gap around it | 190',
          'Glass | None | 0',
          'Glass | Against reflections and sun | 95',
          'Hanging | Two hooks | 0',
          'Hanging | We come and hang it | 60',
        ],
        fromPrice: true,
        send: {
          what: 'framing-options',
          label: 'Ask for this frame',
          done: 'The framer has your choice, and answers with a date.',
        },
      }),
    }),
  ),

  antiques: kit(
    `
Made around* | year | 1780; 1890; 1925
Style* | choice | Baroque; Classicism; Biedermeier; Art nouveau; Art deco; Mid-century
Kind | choice | Furniture; Clock; Porcelain; Silver; Carpet; Lamp; Book
Material* | choice | Walnut; Oak; Mahogany; Silver; Porcelain; Bronze
Comes from | text | A farmhouse near Hollowdale; An estate in Westbrook
Width | number cm | 118; 24; 62
Height | number cm | 96; 41; 180
Depth | number cm | 54; 16; 40
Condition* | choice | Restored; Untouched; Needs repair; Changed later
Marks | text | Stamped twice on the back; None
Woodworm | choice | Never; Treated; Active
Works | yes | yes; no
`,
    () => ({
      period: season({
        doc: 'Where it belongs between the styles of three centuries.',
        title: 'When it was made',
        attribute: { name: 'periods', label: 'Styles over the years' },
        columns:
          'name:Years|level:How likely, 0 to 3:number|text:Style, and what speaks for it',
        words: ['Not from then', 'Hardly', 'Possible', 'Most likely'],
        rows: [
          '1700 | 0 | Baroque: the legs would be turned',
          '1720 | 0 | Baroque: the curves would be deeper',
          '1740 | 1 | Rococo: no shells on this one',
          '1760 | 2 | Late rococo: the locks fit',
          '1780 | 3 | Classicism: straight legs, thin inlays',
          '1800 | 2 | Classicism: the veneer is a little thick for that',
          '1820 | 1 | Biedermeier: would be plainer',
          '1840 | 0 | Biedermeier: the nails are older',
        ],
        now: 'best',
        empty: 'Nobody has dated it yet',
      }),
      'condition-map': drawing({
        doc: 'What is original, repaired or missing, right where it is.',
        title: 'Condition, part by part',
        attribute: { name: 'condition-points', label: 'Condition by part' },
        rows: [
          'Top | 48 | 24 | Original veneer, one crack closed in 1998.',
          'Handles | 50 | 48 | Four of six are original.',
          'Back leg | 72 | 80 | 6 cm replaced, in the same wood.',
        ],
        empty: 'The seller hasn’t described the parts',
      }),
      'restoration-record': records({
        doc: 'Who worked on it, when, and with what.',
        title: 'What was restored',
        attribute: { name: 'restorations', label: 'Restorations' },
        columns: 'year:Year|work:Work|by:By|undone:Can be undone:yes',
        rows: [
          '2017 | Shellac polished by hand | Workshop Harlow | yes',
          '1998 | Crack in the top closed | Workshop Harlow | yes',
          'Around 1930 | Leg replaced | Unknown | no',
        ],
        empty: 'Nothing was ever restored',
        rowDoc: 'Something somebody did to preserve it.',
      }),
      provenance: records({
        doc: 'The houses it stood in.',
        title: 'Where it stood',
        attribute: { name: 'former-homes', label: 'Where it stood' },
        columns: 'years:Years|place:Place|proof:Known from',
        rows: [
          '1780 to 1911 | Mill at the weir, Hollowdale | List of the inheritance',
          '1911 to 1978 | A doctor’s practice in Westbrook | Photograph of 1934',
          'Since 1978 | The seller’s family | Told by the grandmother',
        ],
        empty: 'Nobody knows where it stood',
        rowDoc: 'A place where it stood.',
      }),
      'expert-opinion': card({
        doc: 'What an expert says about age, worth and condition.',
        title: 'What an expert says',
        icon: 'eye',
        attribute: { name: 'expert-opinions', label: 'Opinion of an expert' },
        columns: 'name:Name|role:Looks at|text:Opinion',
        rows: [
          'Dr. Edda Marlin | Furniture of the 18th century | “An honest piece from around 1780. The leg was replaced well, the lock is the first one. I would rather oil it than polish it.”',
        ],
        empty: 'No expert has seen it yet',
      }),
    }),
  ),

  collectibles: kit(
    `
Kind* | choice | Trading card; Stamp; Comic; Figure; Model car; Postcard; Autograph
Series* | text | Lantern Legends; Harbour Heroes, first edition
Number in the series* | text | 24 of 151; 7
Printed in | year | 1998; 1974; 2020
Grade* | number of 10 | 8.5; 10; 5
Graded by | choice | Orrin Grading; Lumenary Grading; Not graded
Copies known | number | 1200; 38; 45000
Language | language | en; de; es
In its packaging | yes | yes; no
Printing mistake | yes | no; yes
Kept | choice | In a sleeve; In a hard case; In an album; Loose
`,
    (fact) => ({
      grading: scale({
        doc: 'What the grade means, from 1 to 10.',
        title: 'Grade',
        ...fact('Grade'),
        unit: 'of 10',
        levels: [
          'Played with | Creases and soft corners. Good for filling a gap | 0',
          'Good | White edges, but no creases | 4',
          'Excellent | Wear only under a lamp | 6',
          'Near mint | One small flaw | 8',
          'Gem mint | Four sharp corners, printed right in the middle | 9.5',
        ],
        empty: 'Nobody has graded it',
      }),
      'rarity-report': ranking({
        doc: 'How many are known in each grade.',
        title: 'How rare is it?',
        what: 'Grade',
        measure: 'Copies known',
        attribute: { name: 'copies-by-grade', label: 'Copies by grade' },
        rows: [
          'Grade 10 | 14',
          'Grade 9 | 96',
          'Grade 8, like this one | 310',
          'Grade 7 | 420',
          'Lower grades | 360',
        ],
        empty: 'Nobody has counted how many there are',
      }),
      'price-guide': chart({
        doc: 'What copies in this grade were sold for.',
        title: 'What others paid',
        measure: 'Price',
        axis: 'Year',
        unit: 'money',
        attribute: { name: 'past-sales', label: 'Earlier sales' },
        rows: [
          '2020 | 85',
          '2021 | 240',
          '2022 | 190',
          '2023 | 165',
          '2024 | 180',
          '2025 | 205',
        ],
        empty: 'We know of no earlier sales',
      }),
      'set-checklist': checklist({
        doc: 'Which parts of the set are in this lot, and which one still needs.',
        title: 'Which ones are here',
        attribute: { name: 'set-parts', label: 'Parts of the set' },
        columns: 'name:Part|there:Here:yes|text:Note',
        rows: [
          '1, The Lighthouse | yes | Grade 7',
          '2, The Ferry | yes | Grade 8',
          '3, The Storm | no | The rare one',
          '4, The Keeper | yes | Grade 8.5, the star of the lot',
          '5, The Return | no | Easy to find',
        ],
        empty: 'It is sold on its own',
      }),
      'close-up-viewer': turn({
        doc: 'Front, back and corners, large enough to see the print.',
        title: 'Look closely',
        attribute: { name: 'close-ups', label: 'Close-ups' },
        rows: [
          'drawn:frame:210:0 | The front, in daylight',
          'drawn:frame:210:1 | The back, without marks',
          'drawn:frame:210:2 | The upper left corner, ten times larger',
        ],
        empty: 'There are no close-ups yet',
      }),
    }),
  ),

  coins: kit(
    `
Face value* | text | 5 crowns; 1 thaler; 20 pence
Made in* | year | 1898; 1764; 2021
Metal* | choice | Silver; Gold; Copper; Nickel; Platinum
Fineness | number of 1000 | 900; 999.9; 750
Weight in grams* | number g | 27.8; 31.1; 7.98
Diameter | number mm | 38; 32.7; 22
Grade* | choice | Very fine; Fine; Extremely fine; Uncirculated; Proof
Minted at | text | Westbrook; Eastmere, letter E
Edge | choice | Lettered; Smooth; Reeded
Cleaned | yes | no; yes
Certificate | yes | no; yes
`,
    (fact) => ({
      'metal-content': facts({
        doc: 'How much silver or gold is in it.',
        title: 'What is in it',
        attribute: { name: 'metal-content', label: 'Metal content' },
        rows: [
          'Silver | 25.02 g, that is 0.804 ounces',
          'Rest | Copper, so it wears less',
          'Magnetic | No',
          'Rings | High and long when it falls on wood',
        ],
        empty: 'The seller hasn’t said what is in it',
      }),
      'grade-scale': scale({
        doc: 'How well it survived, in the words collectors use.',
        title: 'Grade',
        ...fact('Grade'),
        levels: [
          'Fine | Worn all over, but everything can be read',
          'Very fine | The high points are flat, the hair still shows',
          'Extremely fine | Wear only on the cheek and the eagle’s breast',
          'Uncirculated | Never spent. Small marks from the bag',
          'Proof | Struck twice on a polished blank',
        ],
      }),
      'spot-price': chart({
        doc: 'What the metal alone was worth over the last months.',
        title: 'What the metal is worth',
        measure: 'Worth of the metal',
        axis: 'Month',
        unit: 'money',
        attribute: { name: 'metal-worth', label: 'Worth of the metal' },
        rows: [
          'October | 21.4',
          'November | 22.1',
          'December | 20.8',
          'January | 23.5',
          'February | 24.9',
          'March | 24.2',
        ],
        empty: 'Its worth has nothing to do with the metal',
      }),
      'mint-details': facts({
        doc: 'Where, by whom and how many were made.',
        title: 'How it was made',
        attribute: { name: 'mint', label: 'Mint' },
        rows: [
          'Mint | Westbrook, letter W below the date',
          'Engraver | I. Copper, initials on the shoulder',
          'Made | 214,000 pieces',
          'Survived | About 6,000, most were melted in 1916',
          'Variant | Small date, the rarer one',
        ],
        empty: 'The seller hasn’t described how it was made',
      }),
    }),
  ),

  handmade: kit(
    `
Kind* | choice | Pottery; Jewellery; Knitwear; Woodwork; Leather; Soap; Paper
Made of* | text | Stoneware; Merino wool; Olive wood
Days until it is ready* | number days | 10; 21; 0
Made by | choice | One person; A family; A workshop
Every one is different | yes | yes; no
Can be personalised* | yes | yes; no
Letters that fit | number | 18; 0; 40
Colour | colour | Sand; Indigo; Moss
Food safe | yes | yes; no
Dishwasher | yes | yes; no
Made in | text | Lindenau; Saint Orla
`,
    () => ({
      'maker-story': card({
        doc: 'Who makes it, and how they came to it.',
        title: 'Who makes it',
        icon: 'user',
        attribute: { name: 'about-the-maker', label: 'About the maker' },
        columns: 'name:Name|role:Makes|text:Their story',
        rows: [
          'Tilda Moss | Stoneware, since 2009 | Used to draw bridges for a living. The kiln stands in a former bakery, and is fired on Thursdays. If a cup tilts a little, it was a Friday.',
        ],
        empty: 'The maker hasn’t told their story yet',
      }),
      personalisation: form({
        doc: 'A name, a date or a drawing on it.',
        title: 'Make it yours',
        text: 'Up to 18 letters. The maker sends you a picture before the kiln goes on.',
        fields: [
          'words:What should be on it?:text!',
          'place:Where?:choice!:In front/At the bottom/Around the edge',
          'idea:Anything else?:long-text',
        ],
        submit: 'Ask the maker',
        done: 'The maker has your words, and sends you a picture',
      }),
      'production-time': steps({
        doc: 'What happens in the days between the order and the parcel.',
        title: 'How it is made',
        attribute: { name: 'making-of', label: 'How it is made' },
        columns: 'when:Day|title:Step|text:What happens',
        rows: [
          'Day 1 | Thrown | On the wheel, one after the other.',
          'Day 3 | Turned | The foot gets its edge, the maker’s sign goes in.',
          'Day 6 | First fire | 950 °C, for a whole night.',
          'Day 8 | Glazed and fired again | 1,240 °C. Now it holds water.',
          'Day 10 | Packed | In paper, without plastic.',
        ],
        empty: 'It is ready, and can be sent tomorrow',
      }),
      'material-origin': map({
        doc: 'Where clay, wool or wood comes from.',
        title: 'Where the material comes from',
        rows: [
          'Workshop | 44.05 | -30.77 | Where it is made',
          'Clay pit | 44.41 | -30.84 | Stoneware clay, 60 km away',
          'Ash for the glaze | 44.18 | -31.0 | From the apple trees of a neighbour',
        ],
      }),
      'custom-request': form({
        doc: 'Asks for something that isn’t in the shop.',
        title: 'Something of your own',
        text: 'Describe it as you would to a friend. The maker says whether it works, how long it takes and what it costs.',
        fields: [
          'idea:What do you have in mind?:long-text!',
          'budget:Up to which price?:number',
          'by:When do you need it?:date',
        ],
        submit: 'Ask the maker',
        done: 'The maker thinks about it, and answers within three days',
      }),
    }),
  ),

  gifts: kit(
    `
For* | choice | Everybody; Her; Him; Children; Parents; Colleagues
Occasion* | choices | Birthday; Wedding; Christmas; Thank you; New home > Birthday, Thank you; Wedding, New home
Wrapped* | yes | yes; no
Card included | yes | yes; no
Can be sent directly | yes | yes; no
Arrives in* | number days | 2; 1; 5
Can be exchanged for | number days | 60; 30
Keeps for | text | Six weeks; Forever
Contains alcohol | yes | no; yes
Weight | weight | 1.2 kg; 0.3 kg; 4.5 kg
`,
    () => ({
      'hamper-builder': builder({
        doc: 'A basket filled piece by piece.',
        title: 'Fill a basket',
        rows: [
          'Basket | Willow, for up to 6 things | 18',
          'Basket | Wooden box with a lid | 24',
          'Something sweet | Lemon biscuits | 6.5',
          'Something sweet | Dark chocolate, three bars | 12',
          'Something to spread | Fig jam | 5.9',
          'Something to spread | Truffle butter | 9.8',
          'Something to drink | Apple juice | 4.5',
          'Something to drink | Elderflower syrup | 7.2',
        ],
        send: {
          what: 'hamper-builder',
          label: 'Have it packed',
          done: 'We pack it, and send you a picture.',
        },
      }),
      'delivery-date': days({
        doc: 'On which days it can arrive.',
        title: 'When should it arrive?',
        attribute: { name: 'no-delivery', label: 'Days without delivery' },
        rows: ['2026-03-15 | 2026-03-16', '2026-04-03 | 2026-04-06'],
        choose: 'Send it then',
        path: 'kits/gifts',
      }),
      'message-card': form({
        doc: 'A few words on a card, written by hand.',
        title: 'What shall the card say?',
        text: 'We write it with a fountain pen. The price stays our secret.',
        fields: [
          'words:Your words:long-text!',
          'from:From:text!',
          'card:Card:choice:Flowers/Stars/Plain',
        ],
        submit: 'Write the card',
        done: 'The card goes on top',
      }),
      'recipient-quiz': finder({
        doc: 'Finds a present from three questions about a person.',
        title: 'Who is it for?',
        questions: [
          'How well do you know them? | A little; Well; Better than anybody',
          'Where are they happiest? | At home; In the kitchen; Outside',
          'What do they say about presents? | “Really, nothing!”; “Something small”; “Surprise me”',
        ],
        advice: [
          'Something to eat | Nobody has to find a place for it, and nobody has it already.',
          'Something for the home | Useful every day, and it doesn’t shout.',
          'Something to do together | A day outside, a class, a dinner. You come along.',
        ],
        path: 'kits/gifts/gift-finder',
        linkLabel: 'Show me presents',
      }),
      'wrapping-options': picker({
        doc: 'Paper, cloth or a box.',
        title: 'How shall we wrap it?',
        rows: [
          'Brown paper | With a twig and a red string. Free',
          'Cloth | A cotton scarf to keep',
          'Box with a ribbon | Closes with a magnet',
          'Not at all | You wrap it yourself. Paper is inside',
        ],
        path: 'kits/gifts',
        next: 'Go on with this',
      }),
    }),
  ),

  'second-hand': kit(
    `
Condition* | choice | Good; New; Like new; Worn; For repair
Owned for* | number months | 26; 4; 120
Reason for selling | choice | Not used; Too small; Moving; Got a new one
Original price* | number | 180; 45; 1200
Flaws | choice | Small marks; None; One repair; Something is missing
Smoke-free home | yes | yes; no
Pets at home | yes | no; yes
Washed or cleaned | yes | yes; no
Bill is there | yes | yes; no
Carbon saved | number kg | 32; 4; 210
Pick-up only | yes | no; yes
`,
    (fact) => ({
      'condition-grade': scale({
        doc: 'How used it is, in plain words.',
        title: 'How used is it?',
        ...fact('Condition'),
        levels: [
          'For repair | Something is broken. The seller says what',
          'Worn | Works, and shows its age',
          'Good | Small marks you see from close up',
          'Like new | Used once or twice',
          'New | Never used, maybe without its box',
        ],
      }),
      'wear-photos': pictures({
        doc: 'Every mark from close up, so nobody is surprised.',
        title: 'The marks, close up',
        attribute: { name: 'wear-pictures', label: 'Pictures of the marks' },
        rows: [
          'drawn:shirt:28:1 | A pulled thread on the left cuff',
          'drawn:shirt:28:2 | A button that was sewn on again',
        ],
        empty: 'The seller found no marks',
      }),
      'reason-for-selling': card({
        doc: 'Why it has to go, in the seller’s words.',
        title: 'Why it is for sale',
        icon: 'message',
        attribute: { name: 'why-it-goes', label: 'Why it is for sale' },
        columns: 'name:In short|role:Had it for|text:The whole story',
        rows: [
          'It hangs in the wardrobe | Two years | “Bought for one winter in the mountains, and then I moved to the sea. It deserves somebody who freezes.”',
        ],
        empty: 'Ask the seller why it has to go',
      }),
      'original-price': figure({
        doc: 'What it costs here, beside what it cost new.',
        title: 'Beside the price of a new one',
        value: 'listing.price.amount',
        with: "price: { amount: 60, currency: 'EUR' }, attributes: { 'original-price': 180 }",
        expected: 60,
        unit: 'money',
        beside: { label: 'New', ...fact('Original price') },
        lessIsBetter: true,
        empty: 'The seller hasn’t said what it cost new',
      }),
      'carbon-saved': figure({
        doc: 'What buying it used saves, beside making a new one.',
        title: 'Better than new',
        value: "numberIn(listing.attributes['carbon-saved'])",
        with: "attributes: { 'carbon-saved': 32, 'carbon-of-a-parcel': 2 }",
        expected: 32,
        unit: 'kg of CO₂ saved',
        beside: {
          label: 'Spent on the parcel, kg',
          attribute: {
            name: 'carbon-of-a-parcel',
            label: 'CO₂ for sending it, in kg',
            type: 'number',
          },
          example: 2,
        },
        text: 'An estimate for things of this kind.',
        asks: [fact.all('Carbon saved')],
        empty: 'Nobody has worked out what it saves',
      }),
    }),
  ),

  crafts: kit(
    `
Kind* | choice | Yarn; Fabric; Beads; Paint; Paper; Tools; Pattern
Made of* | material-mix | Merino 100; Cotton 80, Linen 20
Colour* | colour | Moss; Rust; Natural
Contents* | text | 100 g, 220 m; 1 m × 1.4 m; 250 pieces
Difficulty | choice | Easy; Beginner; Some practice; Hard
Needle size | number mm | 4; 3; 6
Stitches on 10 cm | number | 22; 28; 14
Dye lot | text | 4107; 88-B
Metres in one | number m | 220; 100; 400
Washed at | number °C | 30; 40
`,
    (fact) => ({
      'project-ideas': pictures({
        doc: 'What others made of it.',
        title: 'Made of it',
        attribute: { name: 'made-of-it', label: 'What others made of it' },
        rows: [
          'drawn:shirt:120:0 | A jumper with a round yoke, four balls',
          'drawn:shoe:120:0 | Thick socks for boots, one ball',
          'drawn:bag:120:0 | A net for the market, two balls',
        ],
        empty: 'Nobody has shown what they made of it yet',
      }),
      'material-calculator': fact.asks(
        calculator({
          doc: 'How many balls a project takes.',
          title: 'How much do you need?',
          fields: [
            'area:Area to knit:dm²:78:1:400:1',
            'yarn:Yarn for a dm²:m:13:4:40:0.5',
            'length:One ball holds:m:220:20:1000:5',
            'price:Price of a ball:money:8.9:0.5:100:0.1',
          ],
          results: ['balls:Balls:balls', 'metres:Yarn:m', 'total:Price:money'],
          how: 'A jumper in M is about 78 dm², a scarf 45, a pair of socks 12.',
          body: `const metres = Math.round(area * yarn);
const balls = Math.ceil((metres * 1.05) / length);
const total = balls * price;`,
          from: fact.start('Metres in one', 'length'),
          hint: 'Buy all of them at once: the next batch may have another colour.',
          other: { area: 200 },
        }),
        'Metres in one',
      ),
      'pattern-preview': turn({
        doc: 'The pattern row by row, before one buys it.',
        title: 'Look into the pattern',
        attribute: { name: 'pattern-pages', label: 'Pages of the pattern' },
        rows: [
          'drawn:frame:40:0 | The finished piece',
          'drawn:frame:40:1 | The chart, 24 stitches wide',
          'drawn:frame:40:2 | The first ten rows in words',
        ],
        empty: 'There is no preview of the pattern',
      }),
      difficulty: scale({
        doc: 'How much practice it takes.',
        title: 'How hard is it?',
        ...fact('Difficulty'),
        example: 'Some practice',
        highIs: 'neither',
        levels: [
          'Beginner | You learn everything on the way',
          'Easy | Knit, purl, and a little patience',
          'Some practice | Knitting in the round and reading a chart',
          'Hard | Lace or many colours. Count twice',
        ],
      }),
      'colour-substitutes': records({
        doc: 'Which colours come close when this one is sold out.',
        title: 'If it is sold out',
        attribute: { name: 'similar-colours', label: 'Similar colours' },
        columns: 'name:Instead|how:How it differs|same:Same yarn:yes',
        rows: [
          'Lichen, 4112 | A little greyer | yes',
          'Fern, 4130 | Brighter in the sun | yes',
          'Old Forest, 7-31 | Almost the same, but thinner | no',
        ],
        empty: 'There is nothing quite like this colour',
        rowDoc: 'A colour that comes close.',
      }),
    }),
  ),

  flowers: kit(
    `
Kind* | choice | Bouquet; Single stems; Pot plant; Dried; Wreath
Flowers* | tags | Tulips, Ranunculus, Eucalyptus; Roses; Dried grasses
Colour* | colour | Peach; White; Deep red
Fresh for* | number days | 7; 5; 90
Height | number cm | 45; 30; 70
Stems | number | 20; 12; 1
Grown in | text | Greenhouse in Lindenau; Fields near Saint Orla
Scent | choice | Light; None; Strong
Safe for cats | yes | no; yes
Vase included | yes | no; yes
Order until | time | 14:00; 11:00
`,
    () => ({
      'delivery-date': days({
        doc: 'On which days we can bring them.',
        title: 'When shall we bring them?',
        attribute: { name: 'closed-days', label: 'Days without delivery' },
        rows: ['2026-03-15 | 2026-03-15', '2026-03-22 | 2026-03-23'],
        choose: 'Bring them then',
        path: 'kits/flowers',
      }),
      'bouquet-size': picker({
        doc: 'Three sizes, by stems and by how full a table looks.',
        title: 'How large?',
        attribute: { name: 'bouquet-sizes', label: 'Sizes' },
        rows: [
          'Small | 12 stems, for a bedside table',
          'Medium | 20 stems, for a dining table',
          'Large | 35 stems, for a hall or a stage',
        ],
        empty: 'It comes in one size',
        path: 'kits/flowers',
        next: 'Tie it in this size',
      }),
      'message-card': form({
        doc: 'A card between the flowers.',
        title: 'What shall the card say?',
        text: 'Up to 200 letters. We never write the price on it.',
        fields: ['words:Your words:long-text!', 'from:From:text'],
        submit: 'Add the card',
        done: 'The card goes between the flowers',
      }),
      'care-tips': steps({
        doc: 'How they last a week longer.',
        title: 'Make them last',
        attribute: { name: 'flower-care', label: 'How to care for them' },
        rows: [
          'Cut them | Two centimetres, at an angle, with a sharp knife.',
          'Take off low leaves | Nothing green below the water.',
          'Cold water | Tulips want a hand’s width, roses a full vase.',
          'Every other day | New water, and a new cut.',
          'At night | Somewhere cool. Never beside apples.',
        ],
        empty: 'A card with tips comes with them',
      }),
      'vase-options': builder({
        doc: 'The flowers with a vase that fits.',
        title: 'With a vase?',
        rows: [
          'Vase | None, I have one | 0',
          'Vase | Clear glass, 25 cm | 14',
          'Vase | Stoneware, by hand | 38',
          'Extra | Nothing | 0',
          'Extra | Chocolate, 100 g | 6.5',
          'Extra | A candle | 9',
        ],
        fromPrice: true,
        send: {
          what: 'vase-options',
          label: 'Order it like this',
          done: 'The florist has your wishes.',
        },
      }),
    }),
  ),
};
