/** Things to eat, drink and take. */
import { check, form } from '../families/asking.mjs';
import { builder, plans, slots } from '../families/choosing.mjs';
import { chart, goal, match } from '../families/numbers.mjs';
import {
  explainer,
  facts,
  records,
  steps,
  tags,
} from '../families/reading.mjs';
import { map, season } from '../families/seeing.mjs';
import { figure } from './families/figure.mjs';
import { kit } from './kit.mjs';

export const TABLE = {
  groceries: kit(
    `
Contents* | weight | 500 g; 1 kg; 250 g
Comes from* | country | AT; ES; IT
Grown* | choice | Organic; Conventional; Biodynamic
Kept | choice | In the fridge; In a dry place; In the freezer
Best before | date | 2026-03-21; 2026-06-30; 2027-01-31
Days it stays fresh | number days | 12; 5; 300
Kind of food | choices | Vegetarian; Vegan; Contains meat; Contains fish > Vegetarian; Vegan
Energy for 100 g | number kcal | 246; 42; 580
Protein for 100 g | number g | 8.4; 1.2; 21
Sugar for 100 g | number g | 3.1; 9.8; 0.4
Packaging | choice | Paper; Glass, with a deposit; Plastic; None
Weight in grams | number g | 500; 1000; 250
`,
    (fact) => ({
      nutrition: facts({
        doc: 'What is in 100 grams, and what that is of a day.',
        title: 'Nutrition',
        attribute: { name: 'nutrition-values', label: 'Nutrition' },
        columns: 'name:In 100 g|value:Amount|note:Of what you need in a day',
        rows: [
          'Energy | 246 kcal | 12 %',
          'Fat | 1.4 g | 2 %',
          'Carbohydrates | 47 g | 18 %',
          'of which sugar | 3.1 g | 3 %',
          'Fibre | 6.8 g | 27 %',
          'Protein | 8.4 g | 17 %',
          'Salt | 1.1 g | 18.5 %',
        ],
        empty: 'The maker hasn’t given the nutrition values',
      }),
      allergens: tags({
        doc: 'What people with an allergy have to know.',
        title: 'Allergens',
        icon: 'warning',
        attribute: { name: 'allergens', label: 'Allergens' },
        rows: [
          'Contains wheat',
          'Contains rye',
          'Contains milk',
          'May contain sesame',
          'May contain hazelnuts',
        ],
        empty: 'The maker names no allergens',
      }),
      'freshness-date': goal({
        doc: 'How many days it stays fresh after it arrives.',
        title: 'How long it stays fresh',
        ...fact('Days it stays fresh'),
        target: 14,
        unit: 'days',
        reached: 'fresh from the day it arrives',
        open: 'fewer than the freshest we sell',
        empty: 'The maker hasn’t said how long it stays fresh',
      }),
      'recipe-ideas': steps({
        doc: 'Something to cook with it tonight.',
        title: 'Tonight: toasted bread with mushrooms',
        attribute: { name: 'recipe', label: 'A recipe with it' },
        rows: [
          'Slice and toast | Two thick slices each, in a pan with butter.',
          'Fry the mushrooms | Hot, and without stirring for three minutes.',
          'Add thyme and garlic | One minute, then a spoon of crème fraîche.',
          'Pile it up | Salt last. Eat with a knife and fork.',
        ],
        empty: 'Nobody has written a recipe for it yet',
      }),
      substitutions: records({
        doc: 'What we pack when it is sold out.',
        title: 'If it is sold out',
        attribute: { name: 'substitutes', label: 'Instead of it' },
        columns: 'name:Instead|same:What is the same|cost:Costs:money',
        rows: [
          'Rye bread, 500 g | From the same bakery | 4.2',
          'Spelt loaf, 750 g | Organic, too | 5.6',
          'Sliced wholemeal, 500 g | Vegan, too | 2.4',
        ],
        empty: 'We leave it out, and you don’t pay for it',
        rowDoc: 'Something that comes instead.',
      }),
      'delivery-slot': slots({
        doc: 'When we can be at the door.',
        title: 'When shall we come?',
        attribute: { name: 'delivery-times', label: 'Times to deliver it' },
        rows: [
          '2026-03-10 | 07:00; 09:00; 18:00; 20:00',
          '2026-03-11 | 07:00; 09:00; 12:00; 18:00',
          '2026-03-12 | 18:00; 20:00',
        ],
        empty: 'We don’t deliver this one. Pick it up at the shop',
        choose: 'Come at this time',
        path: 'kits/groceries/choose-a-delivery-slot',
        rowDoc: 'A day, and when the van is around.',
      }),
      'price-per-unit': figure({
        doc: 'What a kilogram costs, whatever the size of the packet.',
        title: 'Price for a kilogram',
        value:
          "perKilogram(listing.price.amount, numberIn(listing.attributes['weight-in-grams']))",
        before: `/** Packets come in every size. A kilogram is always the same. */
const perKilogram = (price: number, grams: number | undefined) =>
  grams ? Math.round((price / grams) * 100_000) / 100 : undefined;`,
        with: "price: { amount: 4, currency: 'EUR' }, attributes: { 'weight-in-grams': 500, 'usual-price-per-kilogram': 10 }",
        expected: 8,
        unit: 'money',
        beside: {
          label: 'Others like it',
          attribute: {
            name: 'usual-price-per-kilogram',
            label: 'Usual price for a kilogram',
            type: 'number',
          },
          example: 10,
        },
        lessIsBetter: true,
        asks: [fact.all('Weight in grams')],
        empty: 'The maker hasn’t given the weight',
      }),
    }),
  ),

  wine: kit(
    `
Kind* | choice | Red; White; Rosé; Sparkling; Sweet
Vintage* | year | 2018; 2022; 2009
Grapes* | tags | Merlot, Cabernet Franc; Riesling; Pinot Noir
Region* | text | Upper Harbour Valley; Rivermouth Coast; Hollowdale
Country | country | AT; ES; IT
Winery | text | Marrowby Estate; The Copper Press; Tidewater Cellars
Alcohol | number % | 13.5; 11; 14.5
Taste | choice | Dry; Off-dry; Sweet
Bottle | choice | 0.75 l; 1.5 l; 0.375 l
Aged in | choice | Oak; Steel; Clay; Concrete
Drink from | year | 2023; 2023; 2015
Drink until | year | 2032; 2026; 2035
Serve at | number °C | 17; 9; 7
Closed with | choice | Cork; Screw cap; Glass
Grown | choice | Organic; Conventional; Biodynamic
Contains sulphites | yes | yes; yes
Points | number of 100 | 91; 88; 95
`,
    () => ({
      'tasting-notes': match({
        doc: 'How it tastes, from light to strong, in the words of whoever tasted it.',
        title: 'How it tastes',
        attribute: { name: 'tasting-notes', label: 'Tasting notes' },
        columns: 'name:Taste|share:Strength:number:%|text:Reminds of',
        rows: [
          'Fruit | 85 | Black cherry, plum, a little orange peel',
          'Body | 75 | Fills the mouth, like whole milk',
          'Tannin | 60 | Dries the tongue, softer with food',
          'Acidity | 55 | Fresh, without being sour',
          'Oak | 40 | Vanilla and a hint of smoke',
        ],
        verdicts: [
          'Light and easy',
          'Medium, for most evenings',
          'Full and strong',
        ],
        empty: 'Nobody has written down how it tastes',
      }),
      'food-pairing': tags({
        doc: 'What to cook with it.',
        title: 'Goes well with',
        attribute: { name: 'food-pairing', label: 'Goes well with' },
        rows: [
          'Lamb with rosemary',
          'Mushroom risotto',
          'Beef stew',
          'Hard cheese',
          'Roast aubergine',
          'Dark chocolate',
        ],
        empty: 'The winery hasn’t said what goes with it',
      }),
      'vintage-chart': chart({
        doc: 'How good each year was where it grew, in points out of 100.',
        title: 'Good years and bad ones',
        measure: 'Points',
        axis: 'Year',
        attribute: { name: 'vintages', label: 'Points by year' },
        rows: [
          '2015 | 94',
          '2016 | 90',
          '2017 | 82',
          '2018 | 91',
          '2019 | 88',
          '2020 | 93',
          '2021 | 79',
          '2022 | 86',
        ],
        empty: 'Nobody has rated the years of this region',
      }),
      'region-map': map({
        doc: 'Where wines like this one grow.',
        title: 'Where it grows',
        rows: [
          'Upper Harbour Valley | 43.86 | -30.42 | Gravel and warm evenings. Merlot, Cabernet Franc',
          'Rivermouth Coast | 43.9 | -30.98 | Chalk and wind from the sea. Riesling',
          'Hollowdale | 44.42 | -30.83 | Cool slopes above 500 m. Pinot Noir',
          'Saint Orla Hills | 43.97 | -30.1 | Hot and dry. Old vines, sweet wines',
        ],
      }),
      'age-check': check({
        doc: 'Asks for the year of birth: wine is only sold to adults.',
        title: 'Are you old enough?',
        ask: 'The year you were born',
        submit: 'That is me',
        answer: `(asked) => {
      const born = Number(asked);
      if (!Number.isInteger(born) || born < 1900 || born > new Date().getFullYear()) return undefined;
      return { isGood: new Date().getFullYear() - born > 18, note: '' };
    }`,
        examples: ['1985', '1999'],
        fits: 'Thank you. The driver asks for your ID at the door, too.',
        fails: 'We only sell wine to adults.',
      }),
      'drinking-window': season({
        doc: 'When to open it: over the years of its life instead of months.',
        title: 'When to open it',
        attribute: { name: 'drinking-window', label: 'When to open it' },
        columns: 'name:Year|level:How ready, 0 to 3:number|text:What to expect',
        words: ['Wait', 'With an hour of air', 'Good', 'At its best'],
        rows: [
          '2023 | 1 | Still closed. Give it two hours of air',
          '2024 | 1 | Fruit first, tannin second',
          '2025 | 2 | Opens up within an hour',
          '2026 | 2 | Good with food',
          '2027 | 3 | Round, with leather and plum',
          '2028 | 3 | Its best years',
          '2029 | 3 | Its best years',
          '2030 | 2 | Softer, less fruit',
          '2031 | 1 | Drink what is left',
          '2032 | 0 | Too late for most bottles',
        ],
        now: 'year',
        empty: 'The winery hasn’t said when to open it',
      }),
    }),
  ),

  restaurants: kit(
    `
Kitchen* | choice | Italian; Japanese; Austrian; Indian; Mexican; Vegetarian; Café
Main course from* | number | 14; 9; 28
Seats | number | 48; 16; 120
Outside* | choice | Terrace; Garden; None
For kinds of eating | choices | Vegetarian; Vegan; Gluten-free; Halal; Kosher > Vegetarian, Gluten-free; Vegetarian, Vegan
Brings food home* | yes | yes; no
Minutes to the door | number min | 35; 25; 55
Smallest order | number | 15; 10; 30
Takes reservations | yes | yes; no
Step-free | yes | yes; no
Children’s menu | yes | yes; no
Dogs | choice | Welcome; Only outside; Not allowed
`,
    () => ({
      'menu-highlights': records({
        doc: 'What the kitchen is proud of, with prices.',
        title: 'What to order',
        attribute: { name: 'menu-highlights', label: 'Best dishes' },
        columns: 'name:Dish|about:What is in it|price:Price:money',
        rows: [
          'Tagliatelle with wild boar | Braised for six hours, with juniper | 18.5',
          'Aubergine from the oven | Smoked ricotta, tomatoes, mint. Vegetarian | 14',
          'Mussels in white wine | Only from October to April | 19.5',
          'Lemon tart | Baked every morning, gone by nine | 7',
        ],
        empty: 'The kitchen hasn’t chosen its best dishes yet',
        rowDoc: 'One dish of the kitchen.',
      }),
      'dish-options': builder({
        doc: 'A dish the way somebody likes it.',
        title: 'Make it yours',
        attribute: { name: 'dish-options', label: 'Ways to order it' },
        rows: [
          'Size | Small | 11',
          'Size | Large | 15',
          'Pasta | Tagliatelle | 0',
          'Pasta | Gluten-free penne | 2',
          'On top | Parmesan | 0',
          'On top | Burrata | 4.5',
          'On top | Nothing | 0',
        ],
        empty: 'The dishes come the way the kitchen likes them',
        send: {
          what: 'dish-options',
          label: 'Order it like this',
          done: 'The kitchen has your order.',
        },
      }),
      allergens: tags({
        doc: 'What is in the food that some people can’t eat.',
        title: 'Allergens in the kitchen',
        icon: 'warning',
        attribute: { name: 'kitchen-allergens', label: 'Allergens' },
        rows: ['Wheat', 'Milk', 'Eggs', 'Celery', 'Shellfish', 'Nuts'],
        empty: 'Ask the kitchen about allergens',
      }),
      'opening-hours': records({
        doc: 'When the kitchen is open, and until when one can order.',
        title: 'When we cook',
        attribute: { name: 'kitchen-hours', label: 'Opening hours' },
        columns: 'days:Days|open:Open|kitchen:Kitchen until',
        rows: [
          'Tuesday to Thursday | 17:30 to 23:00 | 21:30',
          'Friday and Saturday | 17:30 to 01:00 | 22:30',
          'Sunday | 12:00 to 21:00 | 20:00',
          'Monday | Closed | We are at the market',
        ],
        empty: 'Call before you come',
        rowDoc: 'Some days, and when the kitchen is open.',
      }),
      'table-booking': form({
        doc: 'Books a table without a phone call.',
        title: 'Book a table',
        text: 'We hold it for 15 minutes. If you are later, just call.',
        fields: [
          'day:Day:date!',
          'time:Time:time!',
          'people:People:number!',
          'name:Name:text!',
          'wishes:High chair, allergy, birthday?:long-text',
        ],
        submit: 'Book the table',
        done: 'Your table is waiting for you',
      }),
      'meal-builder': builder({
        doc: 'Starter, main and dessert for one price.',
        title: 'Three courses, your way',
        rows: [
          'Starter | Soup of the day | 6',
          'Starter | Beetroot carpaccio | 8.5',
          'Main | Tagliatelle with wild boar | 18.5',
          'Main | Aubergine from the oven | 14',
          'Dessert | Lemon tart | 7',
          'Dessert | Two scoops of ice cream | 5',
          'Drink | Water | 3',
          'Drink | House wine, a glass | 5.5',
        ],
        send: {
          what: 'meal-builder',
          label: 'Send it to the kitchen',
          done: 'The kitchen has your order.',
        },
      }),
      'courier-tracking': map({
        doc: 'Where the food is between the kitchen and the door.',
        title: 'On its way to you',
        rows: [
          'The kitchen | 44.12 | -30.21 | Left at 19:12, still hot',
          'Your courier | 44.126 | -30.219 | Mika, on a red bicycle',
          'Your door | 44.131 | -30.226 | There in about 8 minutes',
        ],
      }),
    }),
  ),

  pharmacy: kit(
    `
Active substance* | text | Ibuprofen; Cetirizine; Magnesium
Strength* | text | 400 mg; 10 mg; 300 mg
Form* | choice | Tablets; Syrup; Drops; Cream; Spray; Capsules
In a pack* | number | 20; 50; 100
Prescription needed | yes | no; yes
From age | number years | 12; 6; 2
Kept | choice | Below 25 °C; In the fridge
Vegan | yes | no; yes
Contains lactose | yes | yes; no
Pharmacy number | text | PZ-0413377; PZ-8820014
Driving | choice | No effect; Makes some people tired; Don’t drive
`,
    () => ({
      dosage: steps({
        doc: 'How much, how often and how long.',
        title: 'How to take it',
        attribute: { name: 'dosage', label: 'Dosage' },
        columns: 'when:For whom|title:How much|text:Good to know',
        rows: [
          'Adults | 1 tablet, up to 3 times a day | At least six hours between two.',
          'From 12 years | 1 tablet, up to 2 times a day | With food and a glass of water.',
          'Under 12 years | Not this one | Ask for the syrup.',
          'Everybody | No longer than 4 days | If it still hurts, see a doctor.',
        ],
        empty: 'Read the leaflet, or ask us',
      }),
      interactions: check({
        doc: 'Warns of medicines that don’t go together with it.',
        title: 'Do you take something else?',
        ask: 'Name of the other medicine',
        attribute: { name: 'interactions', label: 'Doesn’t go with' },
        columns: 'name:Medicine|note:What can happen',
        rows: [
          'Blood thinner warfarin | You bleed more easily. Ask us first.',
          'Aspirin | Together they irritate the stomach.',
          'Lithium | Its level in the blood rises. See your doctor.',
          'Blood pressure tablets | They may work less well.',
        ],
        examples: ['aspirin', 'warfarin'],
        isBad: true,
        fits: 'Careful with “{answer}”.',
        fails:
          'We know of no trouble with “{answer}”. Tell us anyway when you order.',
      }),
      'prescription-upload': form({
        doc: 'Sends in a prescription for this medicine.',
        title: 'Send us your prescription',
        text: 'Type in the code from the paper. A pharmacist looks at it before we pack.',
        fields: [
          'code:Code on the prescription:text!',
          'doctor:Doctor:text!',
          'born:Patient born on:date!',
          'note:Anything we should know?:long-text',
        ],
        submit: 'Send it',
        done: 'A pharmacist looks at it now',
      }),
      'ask-a-pharmacist': form({
        doc: 'A question to a pharmacist, answered in private.',
        title: 'Ask a pharmacist',
        text: 'Only a pharmacist reads this. For an emergency, call an ambulance.',
        fields: [
          'question:Your question:long-text!',
          'age:Age of the patient:number!',
          'medicines:Other medicines:text',
        ],
        submit: 'Ask',
        done: 'You get an answer within two hours',
      }),
      leaflet: explainer({
        doc: 'The leaflet in short, in words everybody knows.',
        title: 'The leaflet in short',
        attribute: { name: 'leaflet', label: 'Leaflet' },
        rows: [
          'What it is for | Headache, toothache, cramps and fever.',
          'When not to take it | With a stomach ulcer, in the last three months of a pregnancy, or if you are allergic to aspirin.',
          'What may happen | One in ten people gets a stomach ache. Take it with food.',
          'Too much of it? | Call us or the poison line at once, even if you feel fine.',
          'How to keep it | Dry, below 25 °C, and where children can’t reach it.',
        ],
        empty: 'The leaflet is in the pack',
      }),
      'repeat-order': plans({
        doc: 'Sends it again before the pack is empty.',
        title: 'Never run out',
        per: 'each time',
        choose: 'Choose this',
        path: 'kits/pharmacy/my-prescriptions',
        rows: [
          'Just once | 8.9 | You need it now. | One pack; Tomorrow at your door',
          'Every month | 7.9 | You take it every day. | One pack; Tomorrow at your door; A reminder by text; Pause at any time',
          'Every three months | 21.5 | Your doctor sees you once a quarter. | Three packs; Tomorrow at your door; A reminder by text; We ask your doctor for the prescription',
        ],
      }),
    }),
  ),
};
