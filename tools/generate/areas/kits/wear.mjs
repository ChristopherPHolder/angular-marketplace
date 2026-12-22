/** Things people wear, carry and put on their skin. */
import { check, form } from '../families/asking.mjs';
import { builder, finder, picker, plans } from '../families/choosing.mjs';
import { collection } from '../families/collection.mjs';
import { goal, scale } from '../families/numbers.mjs';
import {
  checklist,
  explainer,
  facts,
  steps,
  tags,
} from '../families/reading.mjs';
import { drawing, pictures, scene, sizes } from '../families/seeing.mjs';
import { badge } from '../families/telling.mjs';
import { kit } from './kit.mjs';

export const WEAR = {
  fashion: kit(
    `
Size* | size | S; XS; M; L; XL; XXL
Kind | choice | Dress; Shirt; Trousers; Jacket; Coat; Knitwear; Skirt
Colour* | colour | Navy; Cream; Rust; Black
Made of | material-mix | Wool 80, Polyamide 20; Cotton 100; Linen 55, Viscose 45
Cut | choice | Regular; Slim; Loose; Oversized
Pattern | choice | Plain; Striped; Checked; Floral
Length | number cm | 68; 104; 92
Season | choices | Spring; Summer; Autumn; Winter > Autumn, Winter; Spring, Summer
Condition* | choice | New with label; Like new; Good; Worn
Washed at | number °C | 30; 40; 0
Lining | yes | yes; no
Pockets | number | 2; 0; 4
`,
    () => ({
      'size-guide': sizes({
        doc: 'What S, M and L are in centimetres and in other countries.',
        title: 'Size guide',
        columns:
          'size:Size|eu:EU|uk:UK|us:US|chest:Chest in cm|waist:Waist in cm|hips:Hips in cm',
        rows: [
          'XS | 34 | 6 | 2 | 80 to 83 | 62 to 65 | 86 to 89',
          'S | 36 | 8 | 4 | 84 to 87 | 66 to 69 | 90 to 93',
          'M | 38 | 10 | 6 | 88 to 91 | 70 to 73 | 94 to 97',
          'L | 40 | 12 | 8 | 92 to 95 | 74 to 78 | 98 to 101',
          'XL | 42 | 14 | 10 | 96 to 100 | 79 to 84 | 102 to 106',
        ],
      }),
      'fit-finder': finder({
        doc: 'Finds a size from what somebody usually wears, and how they like it.',
        title: 'Which size fits you?',
        questions: [
          'Which size do you usually wear? | XS or S; M; L or larger',
          'How do you like it? | Close to the body; Just right; With room',
          'Will you wear something thick below? | No; A shirt; A jumper',
        ],
        advice: [
          'Your usual size | It is cut the way you like it.',
          'Your usual size, or one more | Take one more if you are between two sizes.',
          'One size more | So nothing pulls across the shoulders.',
        ],
        path: 'kits/fashion/my-sizes',
        linkLabel: 'Keep my size',
      }),
      'complete-the-look': collection({
        entity: 'listing',
        doc: 'What goes with it, from everybody who sells here.',
        title: 'Goes well with it',
        empty: 'We found nothing that goes with it yet',
        sort: '-publishedAt',
        filters: "status: 'live'",
        count: 6,
      }),
      'fabric-and-care': explainer({
        doc: 'What it is made of, how it feels, and how it stays nice.',
        title: 'Fabric and care',
        attribute: { name: 'care', label: 'Fabric and care' },
        rows: [
          'Fabric | 80 % wool and 20 % polyamide. Warm, a little rough, doesn’t crease.',
          'Washing | By hand or at 30 °C in the wool programme, inside out.',
          'Drying | Flat on a towel. On a hanger the shoulders get long.',
          'Repairs | The elbows can take a patch. Matching thread is in the pocket.',
        ],
        empty: 'The seller hasn’t said what it is made of',
      }),
      'colour-swatches': picker({
        doc: 'The colours it comes in.',
        title: 'Colours',
        attribute: { name: 'colours-offered', label: 'Colours to choose from' },
        rows: [
          'Navy | Dark, goes with everything',
          'Cream | Warm white, a little see-through',
          'Rust | Between orange and brown',
          'Moss | Dull green, like a forest in autumn',
        ],
        empty: 'It comes in one colour only',
        path: 'listing/questions/ask-the-seller',
        next: 'Ask for this colour',
      }),
      'virtual-try-on': scene({
        doc: 'How long and how wide it falls beside somebody of 1.75 m.',
        title: 'How it falls on you',
        attribute: { name: 'laid-flat', label: 'Measured lying flat' },
        rows: ['This one | 54 | 68', 'One size more | 57 | 70'],
        beside: 'Somebody of 1.75 m | 46 | 175',
        empty: 'The seller hasn’t measured it',
      }),
      'model-measurements': facts({
        doc: 'Who wears it in the pictures, and in which size.',
        title: 'Who wears it in the pictures',
        attribute: { name: 'model', label: 'Model' },
        rows: [
          'Height | 178 cm',
          'Wears | Size S',
          'Chest | 85 cm',
          'Waist | 66 cm',
          'Hips | 92 cm',
          'Says | “I would take it one larger with a jumper.”',
        ],
        empty: 'Nobody wears it in the pictures',
      }),
    }),
  ),

  shoes: kit(
    `
Size* | size | 42; 38; 40; 44; 45
Fits like | choice | True to size; Smaller; Larger
Width* | choice | Normal; Narrow; Wide
Kind | choice | Trainers; Boots; Sandals; Loafers; Heels; Running shoes
Colour* | colour | Brown; White; Black
Upper | choice | Leather; Suede; Textile; Rubber
Sole | choice | Rubber; Leather; Foam
Heel height | number mm | 25; 0; 85
Waterproof | yes | no; yes
Can be resoled | yes | yes; no
Condition* | choice | Good; New; Like new; Worn; Worn through
Original box | yes | yes; no
Inside length | number mm | 271; 246; 284
`,
    (fact) => ({
      'size-converter': sizes({
        doc: 'One shoe size in every country, and in centimetres.',
        title: 'Which size is that?',
        columns: 'eu:EU|uk:UK|us:US women|usm:US men|foot:Foot in cm',
        rows: [
          '37 | 4 | 6 | 4.5 | 23.5',
          '38 | 5 | 7 | 5.5 | 24.1',
          '39 | 5.5 | 8 | 6.5 | 24.8',
          '40 | 6.5 | 9 | 7.5 | 25.4',
          '41 | 7.5 | 10 | 8.5 | 26.1',
          '42 | 8 | 11 | 9 | 26.7',
          '43 | 9 | 12 | 10 | 27.4',
          '44 | 9.5 | 13 | 10.5 | 28.1',
        ],
      }),
      'width-guide': sizes({
        doc: 'What the letters for the width of a shoe mean.',
        title: 'How wide is your foot?',
        columns:
          'letter:Width|women:Women, ball of the foot in cm|men:Men, ball of the foot in cm|sign:How you notice',
        rows: [
          'Narrow | 21.5 to 22.4 | 23.0 to 24.4 | Your heel slips out of most shoes',
          'Normal | 22.5 to 23.4 | 24.5 to 25.9 | Most shoes fit',
          'Wide | 23.5 to 24.4 | 26.0 to 27.0 | Your little toe gets sore',
          'Extra wide | 24.5 and more | 27.1 and more | You always buy a size too long',
        ],
      }),
      'foot-scan': steps({
        doc: 'How to measure both feet with a sheet of paper.',
        title: 'Measure your feet',
        rows: [
          'Wait for the evening | Feet are up to half a size larger than in the morning.',
          'Stand on a sheet of paper | With the heel against the wall, and in the socks you will wear.',
          'Mark the longest toe | It isn’t always the big one.',
          'Measure to the wall | Both feet. The longer one counts.',
          'Add a thumb | One centimetre for daily shoes, one and a half for running.',
        ],
      }),
      'sole-details': drawing({
        doc: 'The sole from below: where it grips, bends and wears off.',
        title: 'Under the shoe',
        attribute: { name: 'sole-points', label: 'Sole' },
        rows: [
          'Heel | 24 | 74 | 6 mm of rubber left, worn a little on the outside.',
          'Arch | 48 | 66 | Steel shank inside, stays stiff.',
          'Ball | 72 | 72 | Deep grooves, good on wet stone.',
        ],
        empty: 'The seller hasn’t described the sole',
      }),
      'pair-condition': scale({
        doc: 'How much both shoes were worn.',
        title: 'Condition of the pair',
        ...fact('Condition'),
        levels: [
          'Worn through | Needs a cobbler first',
          'Worn | Creases and a heel worn down, but nothing broken',
          'Good | Worn on some days. The sole has most of its life left',
          'Like new | Worn inside, once or twice',
          'New | Never worn, in the box',
        ],
      }),
    }),
  ),

  watches: kit(
    `
Reference* | text | 4471.20; 116-B; 8820-03
Made in* | year | 1987; 2011; 1968; 2021
Movement* | choice | Automatic; Manual; Quartz; Solar
Diameter* | number mm | 39; 36; 42
Thickness | number mm | 11.6; 9.2; 14.1
Lug to lug | number mm | 47; 43; 50
Case | choice | Steel; Gold; Titanium; Steel and gold; Ceramic
Glass | choice | Sapphire; Acrylic; Mineral
Water-resistant to | number m | 100; 30; 300
Strap | choice | Steel bracelet; Leather; Rubber; Textile
Original box | yes | yes; no
Original papers | yes | yes; no
Last service | date | 2023-04-18; 2019-11-02
Years since the last service | number | 3; 1; 6
Polished | yes | no; yes
`,
    (fact) => ({
      'authenticity-check': checklist({
        doc: 'What a watchmaker looked at to say whether it is real.',
        title: 'Is it real?',
        attribute: { name: 'watch-checks', label: 'Checked by a watchmaker' },
        columns: 'name:What|there:Right:yes|text:What they saw',
        rows: [
          'Serial number | yes | Fits the reference and the year',
          'Movement | yes | The right calibre, signed by the maker',
          'Dial and hands | yes | Original, never painted over',
          'Crown | no | Replaced in a service, not by the maker',
          'Case back | yes | Engraving as deep as it should be',
        ],
        empty: 'No watchmaker has looked at it yet',
      }),
      'movement-details': facts({
        doc: 'What ticks inside, and how well.',
        title: 'Inside',
        attribute: { name: 'movement', label: 'Movement, in detail' },
        rows: [
          'Calibre | 2824, 25 jewels',
          'Beats an hour | 28,800',
          'Runs without winding | 38 hours',
          'Gains or loses a day | 4 seconds too fast',
          'Beat error | 0.3 ms',
          'Swing | 285° lying flat',
        ],
        empty: 'Nobody has measured the movement',
      }),
      'box-and-papers': checklist({
        doc: 'What comes with the watch. Collectors pay more for a full set.',
        title: 'Box and papers',
        attribute: { name: 'full-set', label: 'What comes with it' },
        columns: 'name:What|there:Here:yes|text:Note',
        rows: [
          'Outer box | yes | A little faded',
          'Inner box | yes | With the cushion',
          'Warranty card | yes | Dated 1987, stamped by the shop',
          'Manual | no | Lost before the last owner',
          'Spare links | yes | Two of them',
        ],
        empty: 'The watch comes on its own',
      }),
      'service-interval': goal({
        doc: 'How long until the watch should be oiled again.',
        title: 'Until the next service',
        ...fact('Years since the last service'),
        target: 5,
        unit: 'years',
        reached: 'since the last service',
        open: 'to go',
        empty: 'Nobody knows when it was serviced',
      }),
      'wrist-preview': scene({
        doc: 'How large it is on a wrist.',
        title: 'On your wrist',
        attribute: { name: 'case-size', label: 'Case, measured' },
        rows: ['The case | 3.9 | 4.7', 'With the crown | 4.3 | 4.7'],
        beside: 'A wrist of 17 cm | 5.6 | 5',
        empty: 'The seller hasn’t measured the case',
      }),
      'reference-lookup': check({
        doc: 'What a reference number says about a watch.',
        title: 'What does the number mean?',
        ask: 'Reference number',
        attribute: { name: 'references', label: 'Reference numbers' },
        columns: 'name:Reference|note:What it says',
        rows: [
          '4471.20 | Steel, black dial, made from 1984 to 1991.',
          '4471.30 | The same with a white dial. Rarer.',
          '4473.20 | With a date, from 1989 on.',
        ],
        examples: ['4471.20', '4473.20'],
        fits: '{answer} is a number we know.',
        fails: '{answer} isn’t a number from this maker.',
      }),
    }),
  ),

  jewellery: kit(
    `
Kind | choice | Ring; Necklace; Bracelet; Earrings; Brooch
Metal* | choice | Yellow gold; White gold; Rose gold; Platinum; Silver
Fineness* | choice | 750; 585; 375; 925; 950
Ring size* | number | 54; 50; 58
Weight | weight | 4.2 g; 2.8 g; 11.5 g
Main stone* | choice | Diamond; Sapphire; Emerald; Ruby; Pearl; None
Carat | number ct | 0.72; 0.31; 1.4
Clarity | choice | VS1; VVS2; SI1; IF
Colour of the stone | text | G, nearly colourless; Deep blue; Light pink
Setting | choice | Prongs; Bezel; Pavé; Channel
Hallmark | text | 750 and a lion’s head; 925
Can be resized | yes | yes; no
Made around | year | 1935; 2019; 1978
`,
    () => ({
      'ring-sizer': sizes({
        doc: 'Ring sizes in every system, by the inside of a ring one has.',
        title: 'Find your ring size',
        columns: 'eu:EU|uk:UK|us:US|inside:Inside in mm',
        rows: [
          '50 | K | 5.25 | 15.9',
          '52 | L ½ | 6 | 16.6',
          '54 | N | 6.75 | 17.2',
          '56 | O ½ | 7.5 | 17.8',
          '58 | Q | 8.25 | 18.5',
          '60 | R ½ | 9 | 19.1',
          '62 | T | 9.75 | 19.7',
        ],
      }),
      'stone-certificate': badge({
        doc: 'What a laboratory wrote about the stone.',
        title: 'Certificate of the stone',
        icon: 'gem',
        attribute: { name: 'stone-certificates', label: 'Stone certificates' },
        columns: 'name:What|text:What it says|by:Laboratory|day:Day:day',
        rows: [
          '0.72 carat brilliant | Colour G, clarity VS1, excellent cut. Not treated. | Lumenary Gem Lab | 2024-05-14',
          'Natural origin | Grown in the earth, not in a laboratory. | Lumenary Gem Lab | 2024-05-14',
        ],
        empty: 'There is no certificate for the stone',
      }),
      'metal-guide': explainer({
        doc: 'What gold, silver and platinum are like to wear.',
        title: 'Which metal is right?',
        rows: [
          'Yellow gold | Warm, and easy to repair. 750 is softer and more yellow than 585.',
          'White gold | Gets its white from a thin layer of rhodium, renewed every few years.',
          'Rose gold | Copper makes it pink and harder than the others.',
          'Platinum | The heaviest. Scratches don’t cost metal, they only move it.',
          'Silver | Affordable and bright. Turns dark in the drawer, and shiny again with a cloth.',
        ],
      }),
      'engraving-preview': form({
        doc: 'What should be written on the inside.',
        title: 'Have it engraved',
        text: 'Up to 24 letters fit inside. The goldsmith sends you a drawing before the first cut.',
        fields: [
          'words:What should it say?:text!',
          'letters:Letters:choice!:Straight/Handwritten/Capitals',
          'side:Where:choice:Inside/Outside',
        ],
        submit: 'Ask for a drawing',
        done: 'The goldsmith draws it and writes to you',
      }),
      'stone-comparison': plans({
        doc: 'The same ring with three different stones.',
        title: 'Which stone?',
        per: 'with this stone',
        choose: 'Design it with this one',
        path: 'kits/jewellery/design-a-ring',
        rows: [
          'Lab-grown diamond | 890 | You want size and sparkle for the money. | 1 carat; Hardness 10; No mining',
          'Natural diamond | 3200 | You want something that keeps its value. | 0.7 carat; Hardness 10; Certificate',
          'Sapphire | 1450 | You want a colour nobody else has. | 1.2 carat; Hardness 9; Certificate',
        ],
      }),
    }),
  ),

  'luxury-bags': kit(
    `
Model* | text | Harbour tote; Meridian flap bag; Sable bucket
Size* | choice | Small; Mini; Medium; Large
Leather | choice | Calfskin; Lambskin; Canvas; Goatskin; Exotic
Colour* | colour | Black; Tan; Burgundy
Hardware | choice | Gold; Silver; Palladium; Ruthenium
Made around* | year | 2016; 2009; 2021
Date code | text | FL 3126; SD 0149
Condition | choice | Very good; New; Good; Visible wear
Width | number cm | 28; 19; 36
Receipt | yes | yes; no
Dust bag | yes | yes; no
Serviced by the maker | yes | no; yes
`,
    () => ({
      'authenticity-check': checklist({
        doc: 'What an expert looked at, seam by seam.',
        title: 'Is it real?',
        attribute: { name: 'bag-checks', label: 'Checked by an expert' },
        columns: 'name:What|there:Right:yes|text:What they saw',
        rows: [
          'Stitching | yes | Nine stitches to the inch, slanted',
          'Date code | yes | Fits the factory and the year',
          'Zip | yes | Runs softly, signed on the back',
          'Stamp | yes | Thin letters, pressed and not printed',
          'Lining | no | Replaced by a workshop in 2020',
        ],
        empty: 'No expert has looked at it yet',
      }),
      'wear-map': drawing({
        doc: 'Every mark, right where it is.',
        title: 'Where it shows its age',
        attribute: { name: 'wear', label: 'Marks' },
        rows: [
          'Corner | 22 | 78 | The colour is rubbed off, 4 mm.',
          'Handle | 50 | 16 | A little darker where the hand holds it.',
          'Clasp | 52 | 48 | Fine scratches, only in the light.',
        ],
        empty: 'The seller found no marks',
      }),
      'what-fits-inside': scene({
        doc: 'How large the inside is beside a phone.',
        title: 'What fits inside',
        attribute: { name: 'inside', label: 'Inside, measured' },
        rows: ['Main compartment | 26 | 17', 'Inner pocket | 15 | 11'],
        beside: 'A phone | 7.5 | 15.5',
        empty: 'The seller hasn’t measured the inside',
      }),
      'strap-options': builder({
        doc: 'Other straps for the bag, and what they cost.',
        title: 'Choose a strap',
        rows: [
          'Strap | The one it has | 0',
          'Strap | Wide canvas, striped | 95',
          'Strap | Chain, gold-coloured | 140',
          'Length | 90 cm, on the shoulder | 0',
          'Length | 120 cm, across the body | 15',
        ],
        fromPrice: true,
        send: {
          what: 'strap-options',
          label: 'Ask for this strap',
          done: 'The seller has your choice, and answers with a price.',
        },
      }),
      'date-code-lookup': check({
        doc: 'What the code inside says about where and when it was made.',
        title: 'Read the date code',
        ask: 'Code inside the bag',
        attribute: { name: 'date-codes', label: 'Date codes' },
        columns: 'name:Code|note:What it says',
        rows: [
          'FL 3126 | Made in week 32 of 2016.',
          'SD 0149 | Made in week 4 of 2019.',
        ],
        examples: ['FL 3126', 'SD 0149'],
        fits: '{answer} is a code this maker used.',
        fails:
          'We don’t know the code {answer}. Have it checked before you pay.',
      }),
    }),
  ),

  beauty: kit(
    `
For* | choice | Dry skin; Oily skin; Normal skin; Sensitive skin; All skin
Contents* | volume | 50 ml; 30 ml; 200 ml
Shade | text | 24, warm sand; 12, porcelain; 41, chestnut
Scent | choice | Without; Light; Strong
Opened | yes | no; yes
Best before | date | 2027-09-30; 2026-12-31
Good after opening for | number months | 12; 6; 24
Vegan* | yes | yes; no
Tested on animals | yes | no; no
Sun protection factor | number | 30; 0; 50
Can be refilled | yes | yes; no
Packaging | choice | Glass; Plastic; Aluminium; Paper
`,
    () => ({
      'shade-finder': finder({
        doc: 'Finds a shade from skin, veins and what the sun does.',
        title: 'Which shade is yours?',
        questions: [
          'What does the sun do to your skin? | Burns at once; Burns, then tans; Tans easily; Hardly changes it',
          'How do the veins on your wrist look? | Blue; Between blue and green; Green',
          'How much should it cover? | A hint; Medium; Everything',
        ],
        advice: [
          'Porcelain, 10 to 14 | Light, with a cool undertone.',
          'Sand, 20 to 26 | Medium light. Go one darker in summer.',
          'Honey, 30 to 36 | Medium, with a warm undertone.',
          'Chestnut, 40 to 48 | Deep and warm, without going grey.',
        ],
        path: 'kits/beauty',
        linkLabel: 'Take the skin quiz',
      }),
      ingredients: tags({
        doc: 'What is in it, the most first.',
        title: 'What is in it',
        attribute: { name: 'ingredients', label: 'Ingredients' },
        rows: [
          'Water',
          'Glycerin',
          'Squalane from olives',
          'Niacinamide 5 %',
          'Panthenol',
          'Hyaluronic acid',
          'Vitamin E',
        ],
        empty: 'The seller hasn’t listed what is in it',
      }),
      'skin-routine': steps({
        doc: 'Where it goes between cleaning and sun protection.',
        title: 'When to use it',
        attribute: { name: 'routine', label: 'How to use it' },
        columns: 'when:When|title:Step|text:How',
        rows: [
          'Morning and evening | Clean your face | With lukewarm water. Pat it dry.',
          'One minute later | Two drops of this | Press it in, don’t rub.',
          'Once it is dry | Your usual cream | A little is enough.',
          'Mornings only | Sun protection | Always last, also in winter.',
        ],
        empty: 'The seller hasn’t said how to use it',
      }),
      'patch-test-advice': explainer({
        doc: 'How to find out in two days whether the skin likes it.',
        title: 'Try it on a small spot first',
        rows: [
          'Where | Inside your elbow. The skin there is as thin as on your face.',
          'How | A drop in the evening, and don’t wash it off for a day.',
          'What is normal | A light tingle that goes away within minutes.',
          'When to stop | If it itches, burns or turns red. Wash it off, and send it back.',
        ],
      }),
      'refill-plan': plans({
        doc: 'Refills that come before the old one is empty.',
        title: 'Never run out',
        per: 'each time',
        choose: 'Choose this',
        path: 'kits/beauty/my-routine',
        rows: [
          'Just once | 32 | You want to try it first. | One bottle; Free returns',
          'Every two months | 26 | You use it morning and evening. | One refill; Free delivery; Pause at any time',
          'Every four months | 28 | You use it evenings only. | One refill; Free delivery; Pause at any time',
        ],
      }),
      'results-gallery': pictures({
        doc: 'What it did for others, without filters.',
        title: 'What it did for others',
        attribute: { name: 'results', label: 'Pictures of results' },
        rows: [
          'drawn:person:15:0 | Before, on a Monday morning',
          'drawn:person:35:0 | After four weeks, in the same light',
          'drawn:bottle:320:0 | What was left in the bottle by then',
        ],
        empty: 'Nobody has shown a result yet',
      }),
    }),
  ),
};
