/** Things companies trade in, and everything one signs a contract for. */
import { check, form } from '../families/asking.mjs';
import {
  calculator,
  days,
  finder,
  picker,
  plans,
  slots,
} from '../families/choosing.mjs';
import { chart, goal, ranking, scale } from '../families/numbers.mjs';
import {
  checklist,
  explainer,
  facts,
  records,
  steps,
} from '../families/reading.mjs';
import { drawing, player, season } from '../families/seeing.mjs';
import { action, badge } from '../families/telling.mjs';
import { figure } from './families/figure.mjs';
import { kit } from './kit.mjs';

export const BUSINESS = {
  'equipment-hire': kit(
    `
Machine* | choice | Mini digger; Lift; Generator; Van; Tent; Sound system; Drill
Price for a day* | number | 95; 24; 380
Price for a week | number | 420; 90; 1650
Deposit* | number | 300; 50; 1500
Weight | weight | 1.8 t; 32 kg; 7.5 t
Runs on | choice | Diesel; Mains; Battery; Petrol
Licence needed | choice | None; Car; Truck; Operator’s licence
Handed over | choice | Pick it up; We bring it
Hired at least | number days | 1; 3
Reaches | number m | 2.4; 12
Checked on | date | 2026-02-18; 2026-01-20
Insured | yes | yes; no
`,
    (fact) => ({
      'hire-calendar': days({
        doc: 'On which days it is still in the yard.',
        title: 'Is it free?',
        attribute: { name: 'hired-days', label: 'Days it is hired out' },
        rows: [
          '2026-03-12 | 2026-03-14',
          '2026-03-23 | 2026-03-27',
          '2026-04-07 | 2026-04-08',
        ],
        choose: 'Reserve from this day',
        path: 'kits/equipment-hire',
      }),
      'damage-cover': plans({
        doc: 'Who pays when something breaks.',
        title: 'If something breaks',
        per: 'a day',
        choose: 'Take this cover',
        path: 'kits/equipment-hire',
        attribute: { name: 'damage-covers', label: 'Covers' },
        rows: [
          'None | 0 | You have your own insurance. | You pay all of it, up to its worth',
          'Usual | 9 | You have done this before. | You pay the first 500; Theft from a locked place',
          'All of it | 19 | It is your first digger. | You pay nothing; Theft; Tyres and glass',
        ],
        empty: 'Insurance is in the price',
      }),
      'pickup-checklist': checklist({
        doc: 'What to look at together before driving off.',
        title: 'Before you drive off',
        ticks: true,
        attribute: { name: 'pickup-checklist', label: 'To check at pick-up' },
        rows: [
          'Take photos from all four sides | With the hour meter on one of them',
          'Oil and fuel | It has to come back as full as it leaves',
          'Start it once | And stop it. Where is the red button?',
          'Straps on the trailer | Four, not two',
          'Papers | They stay in the box behind the seat',
        ],
        empty: 'Somebody shows you everything',
      }),
      'price-by-duration': fact.asks(
        calculator({
          doc: 'What it costs for a number of days, and when a week is cheaper.',
          title: 'What does it cost?',
          fields: [
            'days:Days:days:4:1:180:1',
            'day:Price for a day:money:95:1:5000:1',
            'week:Price for a week:money:420:1:25000:5',
            'way:Brought and picked up:money:60:0:1000:5',
          ],
          results: [
            'total:Together:money',
            'each:For each day:money',
            'cheaper:A week is cheaper from:days',
          ],
          body: `const weeks = Math.floor(days / 7);
const rest = Math.min((days % 7) * day, week);
const total = weeks * week + rest + way;
const each = total / days;
const cheaper = Math.floor(week / day) + 1;`,
          from: fact.start('Price for a day', 'day'),
          other: { days: 14 },
        }),
        'Price for a day',
      ),
      'operator-option': picker({
        doc: 'Whether somebody comes along who can handle it.',
        title: 'Who drives it?',
        attribute: { name: 'operators', label: 'Who operates it' },
        rows: [
          'You do | We show you for half an hour, that is free',
          'We do | An operator for 48 an hour, at least four hours',
          'We start, you go on | Two hours together, then it is yours',
        ],
        empty: 'You use it yourself',
        path: 'kits/equipment-hire',
        next: 'Reserve it like this',
      }),
    }),
  ),

  wholesale: kit(
    `
Product group* | choice | Food; Textiles; Packaging; Household; Electronics; Cosmetics
Smallest order* | number | 200; 24; 5000
Sold in | choice | Boxes; Pallets; Pieces; Rolls
Pieces in a box* | number | 24; 12; 500
Boxes on a pallet | number | 60; 40
Ready in* | number days | 14; 3; 45
Price from a hundred | number | 3.6; 0.4; 18
Own label possible | yes | yes; no
Comes from | country | ES; DE; PT
Best before, from delivery | number months | 9; 24
In stock | number | 18000; 640
Terms | choice | 30 days; In advance; On delivery
`,
    () => ({
      'volume-prices': calculator({
        doc: 'The price for each piece, by how many one takes.',
        title: 'What do you pay for each?',
        fields: [
          'pieces:Pieces:pieces:480:1:100000:12',
          'price:Price for one:money:4.8:0.01:5000:0.05',
          'step:Less with every tenfold:%:12:0:40:1',
        ],
        results: [
          'each:For each:money',
          'total:Together:money',
          'saved:Saved:money',
        ],
        body: `const less = Math.min(0.5, (step / 100) * Math.log10(pieces));
const each = price * (1 - less);
const total = pieces * each;
const saved = pieces * price - total;`,
        from: { field: 'price', value: 'listing.price.amount' },
        other: { pieces: 6000 },
      }),
      'minimum-order': goal({
        doc: 'How many are still missing until the smallest order.',
        title: 'Until the smallest order',
        attribute: {
          name: 'pieces-together',
          label: 'Pieces ordered so far',
          type: 'number',
        },
        example: 140,
        target: 200,
        unit: 'pieces',
        reached: 'That is enough. We can pack it.',
        open: 'Other shops can join in until then.',
      }),
      'sample-request': action({
        doc: 'Asks for one piece to touch.',
        icon: 'gift',
        label: 'Ask for a sample',
        text: 'One piece, free for shops. It is on its way within two days.',
        run: "this.store.send('sample-request', { wants: 'a sample' }, this.listingId)",
        done: 'The sample goes out within two days',
      }),
      'lead-time': steps({
        doc: 'What happens between order and delivery, with days.',
        title: 'When will it be there?',
        attribute: { name: 'lead-times', label: 'Steps until delivery' },
        columns: 'when:Day|title:Step|text:What happens',
        rows: [
          'Day 1 | Confirmed | You get a price and a date in writing.',
          'Day 3 | Produced | Or taken from the shelf, up to 500 pieces.',
          'Day 11 | Checked | One in fifty is opened.',
          'Day 12 | Loaded | You get the number of the truck.',
          'Day 14 | At your ramp | Between seven and noon.',
        ],
        empty: 'Ask how long it takes',
      }),
      'trade-terms': explainer({
        doc: 'Who pays what, and who carries the risk on the way.',
        title: 'Terms',
        attribute: { name: 'trade-terms', label: 'Terms' },
        rows: [
          'Payment | 30 days after the bill. 2 % less within ten days.',
          'Freight | We pay it from 800 on, inside the country.',
          'Risk on the way | Ours until it stands on your ramp.',
          'Faults | Tell us within eight days. We send new ones first and ask later.',
          'Returns | Unopened boxes within 30 days, you pay the way.',
        ],
        empty: 'The usual terms of this marketplace apply',
      }),
      'own-label': form({
        doc: 'Asks for the same thing with one’s own name on it.',
        title: 'With your name on it',
        text: 'From 1,000 pieces on. You see a first one before we print the rest.',
        fields: [
          'brand:Name on the label:text!',
          'pieces:How many?:number!',
          'packaging:Packaging:choice:As it is/In your colours/Something new',
          'wishes:Anything else?:long-text',
        ],
        submit: 'Ask for an offer',
        done: 'You get an offer with a drawing within a week',
      }),
    }),
  ),

  industrial: kit(
    `
Kind* | choice | Pump; Motor; Conveyor; Milling machine; Compressor; Bearing; Robot arm
Maker* | text | Orrin Works; Lumenary Drives
Made in* | year | 2019; 2004; 2025
Power* | number kW | 5.5; 0.4; 75
Voltage | number V | 400; 230; 24
Hours run | number h | 8200; 0; 31000
Weight | weight | 184 kg; 2.1 kg; 3.4 t
Protection class | choice | IP55; IP20; IP67
Working pressure | number bar | 10; 6; 160
Comes with manual | yes | yes; no
Still connected | yes | yes; no
Needs a crane | yes | yes; no
`,
    () => ({
      'technical-drawing': drawing({
        doc: 'The machine with its connections and measures.',
        title: 'Where is what?',
        attribute: { name: 'machine-points', label: 'Points on the machine' },
        rows: [
          'Inlet | 16 | 58 | DN 50, flange with four holes',
          'Outlet | 52 | 16 | DN 40, turns by 90 degrees',
          'Motor | 78 | 52 | 5.5 kW, 1,450 turns a minute',
          'Feet | 46 | 88 | Four holes of 14 mm, 320 × 210 mm apart',
        ],
        empty: 'Ask for a drawing',
      }),
      certifications: badge({
        doc: 'Which tests it passed.',
        title: 'Tested and approved',
        icon: 'check',
        attribute: { name: 'machine-certificates', label: 'Certificates' },
        columns: 'name:What|text:What it means|by:Issued by|day:Day:day',
        rows: [
          'Safe to run in the EU | Declaration of the maker, with the file behind it | Orrin Works | 2019-05-02',
          'Pressure test | 15 bar for an hour, without a drop | Test Office Eastmere | 2025-10-21',
          'Electrical safety | Checked while running and standing still | Workshop Harlow | 2026-01-15',
        ],
        empty: 'It comes without certificates',
      }),
      'spare-parts': records({
        doc: 'Which parts wear out, and whether one still gets them.',
        title: 'Spare parts',
        attribute: { name: 'spare-parts', label: 'Spare parts' },
        columns: 'name:Part|number:Number|price:Price:money|stock:In stock:yes',
        rows: [
          'Seal kit | OW-1180 | 48 | yes',
          'Bearing, motor side | OW-6306 | 22.5 | yes',
          'Impeller | OW-2044 | 310 | no',
        ],
        empty: 'Ask the maker for spare parts',
        rowDoc: 'A part that can be replaced.',
      }),
      'maintenance-plan': season({
        doc: 'What has to be done in which month.',
        title: 'Maintenance through the year',
        attribute: { name: 'maintenance-plan', label: 'Maintenance by month' },
        words: ['Nothing', 'Look and listen', 'An hour', 'A day off'],
        rows: [
          'January | 1 | Listen to the bearings',
          'February | 0 | Nothing to do',
          'March | 2 | Grease, 12 g on each side',
          'April | 1 | Look for drops below the seal',
          'May | 0 | Nothing to do',
          'June | 2 | Grease, tighten the feet',
          'July | 3 | Factory holiday: new seals, new oil',
          'August | 1 | Listen after the first week',
          'September | 2 | Grease, 12 g on each side',
          'October | 0 | Nothing to do',
          'November | 1 | Measure the current',
          'December | 2 | Grease, and write down the hours',
        ],
        empty: 'It needs no maintenance',
      }),
      'data-sheet': facts({
        doc: 'What the plate on the machine and the manual say.',
        title: 'Data sheet',
        attribute: { name: 'data-sheet', label: 'Data sheet' },
        rows: [
          'Flow | 24 m³ an hour',
          'Height it pumps to | 38 m',
          'Speed | 1,450 turns a minute',
          'Liquids | Water and oil up to 90 °C, no acids',
          'Loudness | 68 dB at one metre',
          'Number | OW-24-38-0117',
        ],
        empty: 'Ask for the data sheet',
      }),
    }),
  ),

  energy: kit(
    `
Kind* | choice | Solar system; Heat pump; Battery; Electricity contract; Charging box; Gas contract
Power* | number kW | 9.8; 5; 11
Makes a year | number kWh | 9400; 0; 4800
Price for a kWh* | number | 0.31; 0.27; 0.38
Guarantee* | number years | 25; 10; 2
Installed within | number weeks | 8; 2; 16
Contract runs | number months | 12; 24; 1
From the sun and wind | percentage | 100; 62
Area needed | number m² | 48; 1
Loudness | number dB | 38; 52
Subsidised | yes | yes; no
Price stays the same for | number months | 24; 12
`,
    (fact) => ({
      'solar-estimate': fact.asks(
        calculator({
          doc: 'How much a roof makes, and what one saves with it.',
          title: 'What does your roof make?',
          fields: [
            'area:Roof that is free:m²:48:5:1000:1',
            'sun:Sun in your region:kWh a kW:980:600:1900:10',
            'used:Of that, used at home:%:35:5:100:5',
            'price:Price for a kWh:money:0.31:0.05:1:0.01',
            'sold:Paid for what you feed in:money:0.08:0:0.5:0.01',
          ],
          results: [
            'saving:You save a year:money',
            'power:Size of the system:kW',
            'made:Made in a year:kWh',
          ],
          how: 'Five square metres of roof carry one kilowatt.',
          body: `const power = area / 5;
const made = Math.round(power * sun);
const saving = made * (used / 100) * price + made * (1 - used / 100) * sold;`,
          from: fact.start('Price for a kWh', 'price'),
          hint: 'A battery roughly doubles what you use yourself.',
          other: { area: 90 },
        }),
        'Price for a kWh',
      ),
      'tariff-comparison': plans({
        doc: 'Which contract fits whose life.',
        title: 'Which contract?',
        per: 'a month, with 2,500 kWh a year',
        choose: 'Change to this one',
        path: 'kits/energy',
        attribute: { name: 'tariffs', label: 'Contracts' },
        rows: [
          'Always the same | 68 | You like to know what comes. | Price fixed for 24 months; All of it from wind and sun',
          'By the hour | 59 | You can wash at noon. | Price changes every hour; Needs a smart meter; Leave every month',
          'With a car | 82 | Something is parked in front of the house. | Half price from midnight to five; Charging box included',
        ],
        empty: 'There is one contract for everybody',
      }),
      'site-survey': slots({
        doc: 'When somebody can come and look at the roof.',
        title: 'Somebody looks at your roof',
        attribute: { name: 'survey-times', label: 'When somebody can come' },
        rows: [
          '2026-03-17 | 09:00; 13:00',
          '2026-03-18 | 11:00',
          '2026-03-24 | 09:00; 11:00; 15:00',
        ],
        empty: 'We call you to find a day',
        choose: 'Ask for this visit',
        path: 'kits/energy',
        rowDoc: 'A day, and when somebody can come.',
      }),
      'payback-chart': chart({
        doc: 'What is still to be earned back, year by year.',
        title: 'When has it paid for itself?',
        measure: 'Earned so far',
        axis: 'Year',
        unit: 'money',
        attribute: { name: 'payback', label: 'Earned back by year' },
        rows: [
          'Year 2 | 2900',
          'Year 4 | 5900',
          'Year 6 | 9000',
          'Year 8 | 12200',
          'Year 10 | 15500',
          'Year 12 | 18900',
        ],
        empty: 'Ask for a calculation for your roof',
      }),
      'subsidy-finder': finder({
        doc: 'Who gives money for it. It replaces no advice.',
        title: 'Who pays a part?',
        questions: [
          'What do you own? | A flat; A house; A company building',
          'How old is it? | New; 20 to 40 years; Older',
          'Have you ordered yet? | No; I have an offer; Yes',
        ],
        advice: [
          'Your town | Many towns pay a fixed amount for a balcony system or a meter. One page to fill in.',
          'The state bank | A cheap loan and a part you never pay back. Apply before you sign.',
          'Your tax office | What was ordered already can still be deducted. Keep every bill.',
        ],
        path: 'kits/energy',
        linkLabel: 'Go through it together',
      }),
    }),
  ),

  charity: kit(
    `
Cause* | choice | Children; Animals; Nature; Sea rescue; Health; Neighbourhood; Culture
Helps in* | text | Port Alder; Hollowdale and around
Goal* | number | 12000; 900; 250000
Reached so far | number | 7850; 120; 96000
Runs until | date | 2026-05-31; 2026-12-31
Goes into the project | percentage | 91; 84; 97
Meals made possible | number | 18400; 600
Founded in | year | 1998; 2016
Volunteers | number people | 140; 12
Donations are tax-free | yes | yes; no
Report every | choice | Three months; Year; Month
`,
    (fact) => ({
      'donation-amount': picker({
        doc: 'An amount, and what it does.',
        title: 'What can you give?',
        attribute: {
          name: 'donation-amounts',
          label: 'Amounts and what they do',
        },
        rows: [
          '10 | Breakfast for a child, for two weeks',
          '25 | A pair of winter boots',
          '60 | An afternoon with a doctor',
          '150 | The heating of the house for a week',
        ],
        empty: 'Every amount helps',
        path: 'kits/charity',
        next: 'Give this amount',
      }),
      'goal-progress': goal({
        doc: 'How much has come together, and what is missing.',
        title: 'How far we are',
        attribute: fact.all('Reached so far').attribute,
        example: 7850,
        target: 12000,
        unit: 'money',
        reached: 'We made it! What comes now goes into next winter.',
        open: 'Every amount counts, small ones most of all.',
      }),
      'impact-report': figure({
        doc: 'What became of the money, beside the year before.',
        title: 'What it became',
        value: "numberIn(listing.attributes['meals-made-possible'])",
        with: "attributes: { 'meals-made-possible': 18400, 'meals-the-year-before': 12700 }",
        expected: 18400,
        unit: 'warm meals',
        beside: {
          label: 'The year before',
          attribute: {
            name: 'meals-the-year-before',
            label: 'Meals the year before',
            type: 'number',
          },
          example: 12700,
        },
        text: 'Of every 100 given, 91 went into the kitchen, 6 into rent and 3 into stamps.',
        asks: [fact.all('Meals made possible')],
        empty: 'The first report comes after a year',
      }),
      'donor-wall': records({
        doc: 'Who gave something, and what they wrote.',
        title: 'They already helped',
        attribute: { name: 'donors', label: 'Donors' },
        columns: 'name:Name|amount:Gave:money|words:Wrote',
        rows: [
          'Class 4b | 86.4 | We sold cake',
          'Somebody | 500 | —',
          'The Ferry Quay choir | 212 | One euro for every wrong note',
        ],
        empty: 'Be the first one here',
        rowDoc: 'Somebody who gave something.',
      }),
      'monthly-giving': calculator({
        doc: 'What a small amount every month becomes.',
        title: 'A little every month',
        fields: [
          'amount:Every month:money:12:1:1000:1',
          'years:For:years:3:1:30:1',
          'tax:Your tax rate:%:25:0:50:1',
        ],
        results: [
          'total:That becomes:money',
          'real:It costs you:money',
          'meals:Warm meals:meals',
        ],
        how: 'A warm meal costs the kitchen 2.40.',
        body: `const total = amount * 12 * years;
const real = total * (1 - tax / 100);
const meals = Math.floor(total / 2.4);`,
        hint: 'You can stop at any time, with one click.',
        other: { amount: 30 },
      }),
    }),
  ),

  businesses: kit(
    `
Kind* | choice | Café; Shop; Workshop; Online shop; Practice; Hotel; Agency
Founded in* | year | 2008; 1964; 2021
Turnover a year* | number | 480000; 95000; 3200000
Profit a year* | number | 72000; 18000; 410000
People | number | 9; 1; 48
Rent a month | number | 3200; 0; 14000
Contract for the rooms until | date | 2031-12-31; 2028-06-30
Reason | choice | Retiring; Something new; Too much work; Family
Stock included | yes | yes; no
Owner stays for | number months | 6; 0; 12
Regular customers | number | 1200; 40
`,
    (fact) => ({
      'key-figures': chart({
        doc: 'Turnover over the last years.',
        title: 'How it has been going',
        measure: 'Turnover',
        axis: 'Year',
        unit: 'money',
        attribute: { name: 'turnover-by-year', label: 'Turnover by year' },
        rows: [
          '2021 | 312000',
          '2022 | 398000',
          '2023 | 431000',
          '2024 | 455000',
          '2025 | 480000',
        ],
        empty:
          'You see the figures once you have signed to keep them to yourself',
      }),
      valuation: fact.asks(
        calculator({
          doc: 'What a business is roughly worth, by its profit.',
          title: 'Is the price fair?',
          fields: [
            'profit:Profit a year:money:72000:0:10000000:1000',
            'wage:Of that, your own wage:money:36000:0:500000:1000',
            'factor:Times:times:4.5:1:15:0.5',
            'goods:Stock and machines:money:40000:0:5000000:1000',
            'debt:Debts you take over:money:15000:0:5000000:1000',
          ],
          results: [
            'worth:Roughly worth:money',
            'earned:What it really earns:money',
            'years:Earned back in:years',
          ],
          how: 'Small shops go for 3 to 5 times what they earn a year.',
          body: `const earned = Math.max(0, profit - wage);
const worth = Math.max(0, earned * factor + goods - debt);
const years = earned > 0 ? Math.round((worth / earned) * 10) / 10 : 0;`,
          from: fact.start('Profit a year', 'profit'),
          other: { profit: 120000 },
        }),
        'Profit a year',
      ),
      'staff-overview': ranking({
        doc: 'Who works there, by kind of work.',
        title: 'Who works there',
        what: 'Work',
        measure: 'People',
        attribute: { name: 'staff', label: 'People by kind of work' },
        rows: [
          'Kitchen | 4',
          'Service | 3',
          'Baking at night | 1',
          'Books and orders | 1',
        ],
        empty: 'The owner does everything alone',
      }),
      'confidentiality-request': form({
        doc: 'Promises to keep the figures to oneself, and asks for them.',
        title: 'See the figures',
        text: 'Staff and customers don’t know yet that it is for sale. So please promise to keep it to yourself.',
        fields: [
          'name:Your name:text!',
          'email:E-mail:email!',
          'plan:What do you want to do with it?:long-text!',
          'money:How would you pay?:choice:My own money/A bank/With partners',
        ],
        submit: 'I promise. Show me the figures',
        done: 'The owner reads it, and then sends you the figures',
      }),
      'transition-plan': steps({
        doc: 'How the keys change hands without anybody noticing.',
        title: 'How it becomes yours',
        attribute: { name: 'transition-plan', label: 'Steps of the handover' },
        columns: 'when:When|title:Step|text:What happens',
        rows: [
          'Month 1 | Look at everything | Books, contracts, the oven. With your adviser.',
          'Month 2 | Sign | At the notary. The price goes to an account nobody touches.',
          'Month 3 | Side by side | You work together, and get to know everybody.',
          'Month 4 | The keys | You decide from now on.',
          'Until month 9 | On the phone | The owner answers whatever you ask.',
        ],
        empty: 'You agree on it together',
      }),
    }),
  ),

  'mobile-plans': kit(
    `
Kind* | choice | Contract; Prepaid; Data only; For children; For companies
Data* | number GB | 20; 5; 100
Price a month* | number | 14.9; 4.9; 39.9
Speed | number Mbit/s | 150; 50; 500
Minutes and texts | choice | As many as you like; 200 a month; None
Contract runs* | number months | 1; 24; 12
Connects with | choice | 5G; 4G
eSIM | yes | yes; no
Abroad | choice | EU included; Whole world; Costs extra
Keep your number | yes | yes; no
One-off fee | number | 0; 9.9; 39
Slower after the data | number kbit/s | 64; 128
`,
    (fact) => ({
      'coverage-map': check({
        doc: 'Whether there is signal where one lives.',
        title: 'Signal where you live?',
        ask: 'Town or postcode',
        attribute: { name: 'coverage', label: 'Places with signal' },
        columns: 'name:Place|note:Signal',
        rows: [
          'Westbrook | 5G everywhere, even in the underground.',
          'Lindenau | 5G outside, 4G in old houses.',
          'Port Alder | 4G, and 5G at the harbour.',
          'Hollowdale | 4G in the village. Nothing behind the mill.',
        ],
        examples: ['Westbrook', 'Hollowdale'],
        fits: 'Yes, you have signal in {answer}.',
        fails: 'We can’t promise signal in {answer}. Try it for 14 days.',
        empty: 'Ask about your town',
      }),
      'plan-comparison': plans({
        doc: 'Three plans beside each other.',
        title: 'Which plan?',
        per: 'a month',
        best: 'The usual',
        choose: 'Take this plan',
        path: 'kits/mobile-plans',
        attribute: { name: 'plans-offered', label: 'Plans' },
        rows: [
          'A little | 7.9 | Messages, maps and the weather. | 5 GB; Calls and texts; Leave every month',
          'The usual | 14.9 | Music on the train, a film now and then. | 20 GB; Calls and texts; EU included; Leave every month',
          'Never think about it | 29.9 | The phone is your internet at home, too. | 100 GB; Calls and texts; EU included; A second card',
        ],
        empty: 'There is only this one',
      }),
      'number-transfer': steps({
        doc: 'How the old number moves along.',
        title: 'Keep your number',
        rows: [
          'Ask for the code | Your old provider sends it by text. It has to.',
          'Tell us the code | While ordering, or later under “My number”.',
          'Wait for a day | We agree on it with your old provider.',
          'Change the card | That night, between midnight and five, the phone is silent.',
          'Say goodbye | The old contract still runs until its end.',
        ],
      }),
      'data-calculator': fact.asks(
        calculator({
          doc: 'How much data a month really takes.',
          title: 'How much data do you need?',
          fields: [
            'video:Films on the way:h a week:2:0:80:0.5',
            'music:Music:h a week:7:0:120:1',
            'maps:Maps and messages:h a day:2:0:20:0.5',
            'calls:Video calls:h a week:1:0:60:0.5',
            'plan:In this plan:GB:20:0:1000:1',
          ],
          results: [
            'needed:You need:GB',
            'left:Left at the end:GB',
            'share:Of the plan, used:%',
          ],
          body: `const needed = Math.ceil((video * 1 + music * 0.07 + calls * 0.9) * 4.3 + maps * 30 * 0.03);
const left = Math.max(0, plan - needed);
const share = plan > 0 ? Math.round((needed / plan) * 100) : 0;`,
          from: fact.start('Data', 'plan'),
          hint: 'What you download at home doesn’t count.',
          other: { video: 10 },
        }),
        'Data',
      ),
      roaming: records({
        doc: 'What it costs in other countries.',
        title: 'In other countries',
        attribute: { name: 'roaming', label: 'Costs abroad' },
        columns: 'name:Where|data:1 GB:money|call:A minute:money|note:Note',
        rows: [
          'In the EU | 0 | 0 | As at home, up to 14 GB',
          'Switzerland | 2.9 | 0.15 | Watch out near the border',
          'United States | 6 | 0.6 | A day pass costs 4.90',
          'On a ship | 19 | 2.5 | Better switch it off',
        ],
        empty: 'It works only at home',
        rowDoc: 'A region, and what it costs there.',
      }),
    }),
  ),

  'medical-equipment': kit(
    `
Kind* | choice | Wheelchair; Bed; Ultrasound; Blood pressure monitor; Hearing aid; Lift; Walker
Maker* | text | Orrin Medical; Fernhill
Made in* | year | 2023; 2016
Carries up to | number kg | 130; 250; 100
Weight | weight | 14.5 kg; 92 kg; 280 g
Width | number cm | 63; 90
Risk class | choice | I; IIa; IIb; III
Last inspection* | date | 2026-01-20; 2025-06-11
Cleaned | choice | Disinfected; Cleaned; Sterile
Insurance pays | choice | With a prescription; Partly; No
Used by one person only | yes | yes; no
Instruction included | yes | yes; no
`,
    (fact) => ({
      certification: badge({
        doc: 'Which approvals and inspections it has.',
        title: 'Approved and inspected',
        icon: 'check',
        attribute: { name: 'medical-certificates', label: 'Approvals' },
        columns: 'name:What|text:What it means|by:By|day:Day:day',
        rows: [
          'Medical device, class I | May be used on people in the whole EU | Orrin Medical | 2023-03-01',
          'Safety inspection | Brakes, frame and battery. Next one in January 2028 | Test Office Eastmere | 2026-01-20',
        ],
        empty: 'Ask for its papers before you use it',
      }),
      'compatibility-check': check({
        doc: 'Whether it works with what is already there.',
        title: 'Does it fit what you have?',
        ask: 'Car, bed or device you have',
        attribute: { name: 'works-together', label: 'Works together with' },
        columns: 'name:With|note:What to know',
        rows: [
          'Stair lift Fernhill 200 | Fits, with the feet folded up.',
          'Car ramp up to 80 cm | Fits, 8 cm of air on both sides.',
          'Cushion 43 × 43 cm | Fits exactly.',
          'Table up to 70 cm | The arms go below it.',
        ],
        examples: ['Car ramp', 'Cushion 43'],
        fits: 'Yes, it works with {answer}.',
        fails: 'Nobody has tried it with {answer}. Ask before you buy.',
        empty: 'Ask the seller whether it fits',
      }),
      'hygiene-grade': scale({
        doc: 'How clean it is, and how that was done.',
        title: 'How clean is it?',
        ...fact('Cleaned'),
        levels: [
          'Cleaned | With soap and water',
          'Disinfected | Every surface, with a record of who did it',
          'Sterile | Sealed in a bag. Open it only when you need it',
        ],
      }),
      'training-material': player({
        doc: 'How to use it, shown in a few minutes.',
        title: 'How to use it',
        kind: 'video',
        attribute: {
          name: 'training-films',
          label: 'Films that show how to use it',
        },
        rows: [
          'Fold and unfold | /demo/tour.mp4 | 1:20',
          'Over a kerb, alone | /demo/tour.mp4 | 2:45',
          'Check the brakes every week | /demo/tour.mp4 | 0:50',
        ],
        empty: 'Somebody shows you how when it is delivered',
      }),
      'service-plan': plans({
        doc: 'Who repairs and inspects it.',
        title: 'Who looks after it?',
        per: 'a year',
        choose: 'Take this one',
        path: 'kits/medical-equipment',
        attribute: { name: 'service-plans', label: 'Service plans' },
        rows: [
          'Inspection | 49 | You change a tyre yourself. | The inspection the law asks for; A reminder',
          'Inspection and repair | 119 | It has to work every day. | The inspection; Repairs with parts; Within three days',
          'Never without | 189 | You can’t do a day without it. | The inspection; Repairs with parts; Another one within four hours',
        ],
        empty: 'Ask the seller about repairs',
      }),
    }),
  ),
};
