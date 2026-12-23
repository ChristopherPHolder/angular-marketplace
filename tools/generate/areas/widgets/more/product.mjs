/** `product`: what helps somebody to decide about a listing, whatever kind of thing it is. */
import { form } from '../../families/asking.mjs';
import {
  builder,
  calculator,
  days,
  finder,
  picker,
  plans,
  slots,
} from '../../families/choosing.mjs';
import { goal, match, chart, ranking, scale } from '../../families/numbers.mjs';
import {
  checklist,
  explainer,
  facts,
  records,
  steps,
  tags,
} from '../../families/reading.mjs';
import {
  drawing,
  map,
  pictures,
  player,
  scene,
  season,
} from '../../families/seeing.mjs';
import { badge } from '../../families/telling.mjs';

const attribute = (name, label) => ({ name, label });

/** Rows of the seller, one below the other or going on to the side. */
function shelf(say) {
  const table = records(say);
  const [[first], ...rest] = say.columns
    .split('|')
    .map((column) => column.split(':'));
  const PIPES = { money: " | amount: 'money'", number: ' | number' };
  const template = `<ul>
  @for (row of rows(); track $index) {
    <li>
      <strong>{{ row.${first} }}</strong>
      ${rest.map(([name, , kind]) => `<span>{{ row.${name}${PIPES[kind] ?? ''} }}</span>`).join('\n      ')}
    </li>
  }
</ul>`;
  const BOXED = `ul { display: grid; gap: calc(var(--space) * 3); margin: 0; padding: 0; list-style: none; }
li { display: grid; gap: var(--space); padding: calc(var(--space) * 4); border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-surface); }
span { color: var(--color-text-muted); }`;
  return Object.assign(
    (at) => ({
      ...table(at),
      usual: 'rows',
      designs: {
        rows: { doc: 'One below the other.', template, styles: BOXED },
        carousel: {
          doc: 'Beside each other, going on to the side.',
          template,
          styles: `${BOXED}
ul { grid-auto-flow: column; grid-auto-columns: min(75%, 16rem); overflow-x: auto; scroll-snap-type: x mandatory; padding-block-end: calc(var(--space) * 2); }
li { scroll-snap-align: start; }`,
        },
      },
      tests: [
        `  it('has a box for each', async () => {
    mount${at.name}();

    expect(await screen.findAllByRole('listitem')).toHaveLength(${say.rows.length});
  });`,
      ],
    }),
    { attributes: table.attributes },
  );
}

export default {
  'advice/needs-quiz': finder({
    doc: 'A few questions that say what to look at first.',
    title: 'What do you need?',
    questions: [
      'How often will you use it? | Now and then; Every week; Every day',
      'Who is it for? | Just me; Two of us; A whole household',
      'What matters most? | The price; That it lasts; The newest features',
    ],
    advice: [
      'Keep it simple | A used one does all you need, and costs much less.',
      'The middle way | A solid model with a warranty serves you for years.',
      'Take the best | Heavy use pays off with better parts that can be repaired.',
    ],
    path: 'search/guided-search/help-me-choose',
    linkLabel: 'Help me choose',
  }),
  'advice/match-score': match({
    doc: 'How well it fits what most people ask of something like it.',
    title: 'Does it suit you?',
    rows: [
      'Easy to start with | 90 | Nothing to set up',
      'Space it needs | 70 | Fits in a small room',
      'Running costs | 65 | Parts now and then',
      'How long it lasts | 85 | Made to be repaired',
    ],
  }),

  'configurator/option-picker': picker({
    doc: 'One of the versions the seller offers.',
    title: 'Choose a version',
    attribute: attribute('versions', 'Versions'),
    rows: [
      'Basic | What you need to get going',
      'Plus | With the larger battery and a case',
      'Complete | Everything, set up for you',
    ],
    empty: 'It comes in one version only',
    path: 'purchase/checkout',
    next: 'Go on with this version',
  }),
  'configurator/finish-picker': picker({
    doc: 'The surface or colour it can be made in.',
    title: 'Choose a finish',
    attribute: attribute('finishes', 'Finishes'),
    rows: [
      'Oiled oak | Warm, and easy to refresh',
      'Black stain | The grain stays visible',
      'White lacquer | Wipes clean, hides the grain',
    ],
    empty: 'There is only the finish you see',
  }),
  'configurator/part-builder': builder({
    doc: 'Put it together part by part, with what it costs.',
    title: 'Build your own',
    rows: [
      'Base | Small | 120',
      'Base | Large | 180',
      'Top | Laminate | 60',
      'Top | Solid wood | 190',
      'Legs | Steel | 40',
      'Legs | Adjustable | 130',
    ],
    send: {
      what: 'part-builder',
      label: 'Ask for this one',
      done: 'The seller has your choice, and answers with a date.',
    },
  }),
  'configurator/set-builder': builder({
    doc: 'Add what goes with it, and see the total.',
    title: 'Make it a set',
    fromPrice: true,
    rows: [
      'Cover | None | 0',
      'Cover | Weatherproof | 45',
      'Spare parts | None | 0',
      'Spare parts | Starter pack | 30',
      'Help | None | 0',
      'Help | Set up at your place | 70',
    ],
    send: {
      what: 'set-builder',
      label: 'Ask for this set',
      done: 'The seller packs your set, and writes to you.',
    },
  }),
  'configurator/personalisation': form({
    doc: 'A name or a few words to have put on it.',
    title: 'Make it yours',
    text: 'Tell the seller what to write on it. You see a sketch before anything is done.',
    fields: [
      'words:What to write:text!',
      'style:Lettering:choice:Plain/Handwritten/Engraved',
      'wishes:Anything else:long-text',
    ],
    submit: 'Ask for a sketch',
    done: 'The seller has your words',
  }),

  'plans/plan-comparison': plans({
    doc: 'The offers side by side, with what each includes.',
    title: 'Choose a plan',
    per: 'a month',
    best: 1,
    choose: 'Take this plan',
    path: 'purchase/checkout',
    rows: [
      'Light | 9 | For trying it out | One person; Help by message',
      'Standard | 19 | For most people | Three people; Help by phone; Updates',
      'Full | 39 | For teams | Everybody; Help the same day; Training',
    ],
  }),
  'plans/licence-picker': picker({
    doc: 'Which rights to buy.',
    title: 'Choose a licence',
    attribute: attribute('licences', 'Licences'),
    rows: [
      'Personal | For your own use, on two devices',
      'Small business | Up to ten people in one company',
      'Unlimited | Any number of people and projects',
    ],
    empty: 'There is one licence for everything',
    path: 'purchase/checkout',
    next: 'Buy this licence',
  }),
  'plans/hire-or-buy': plans({
    doc: 'What it costs to hire it, beside what it costs to own it.',
    title: 'Hire or buy?',
    per: 'in total',
    best: 1,
    choose: 'Go on like this',
    path: 'purchase/checkout',
    rows: [
      'Hire for a day | 25 | For one job | Ready the same day; Nothing to store',
      'Hire for a month | 180 | For a whole project | Swapped if it breaks; Nothing to repair',
      'Buy it | 600 | For regular use | Yours to keep; Sell it later',
    ],
  }),

  'bookings/time-slots': slots({
    doc: 'Free times to come by or to be served.',
    title: 'Pick a time',
    attribute: attribute('free-times', 'Free times'),
    rows: [
      '2026-03-18 | 09:00; 11:00; 14:00',
      '2026-03-19 | 10:00; 16:00',
      '2026-03-23 | 08:00; 12:00; 17:00',
    ],
    empty: 'There are no free times at the moment',
    choose: 'Book this time',
    path: 'listing/viewings/book-a-viewing',
  }),
  'bookings/stay-calendar': days({
    doc: 'The nights that are taken, and the ones that are free.',
    title: 'When can you stay?',
    attribute: attribute('booked-nights', 'Booked nights'),
    rows: ['2026-04-10 | 2026-04-14', '2026-04-22 | 2026-04-27'],
    path: 'purchase/reservations/reserve',
  }),
  'bookings/timetable': records({
    doc: 'What runs on which day.',
    title: 'Timetable',
    attribute: attribute('timetable', 'Timetable'),
    columns: 'day:Day|time:Time|what:What|places:Free places:number',
    rows: [
      'Monday | 18:00 | Beginners | 4',
      'Wednesday | 19:30 | Open practice | 8',
      'Saturday | 10:00 | Advanced | 2',
    ],
    empty: 'There is no timetable yet',
    rowDoc: 'One session in the week.',
  }),
  'bookings/group-size': picker({
    doc: 'How many people come.',
    title: 'How many of you?',
    attribute: attribute('group-sizes', 'Group sizes'),
    rows: [
      'Just you | The price of one place',
      'Two to four | Together at one table',
      'Five or more | A room of your own, ten percent less',
    ],
    empty: 'Everybody books for themselves',
    path: 'purchase/reservations/reserve',
    next: 'Reserve for them',
  }),

  'requests/quote-request': form({
    doc: 'Asks for a price for what somebody has in mind.',
    title: 'Ask for a quote',
    text: 'Say how much you need and by when. The seller answers with a price that holds for two weeks.',
    fields: [
      'amount:How many:number!',
      'when:Needed by:date',
      'details:What else we should know:long-text!',
    ],
    submit: 'Ask for a price',
    done: 'Your request is on its way',
  }),
  'requests/sample-request': form({
    doc: 'Asks for a piece to try before ordering.',
    title: 'Get a sample',
    text: 'A sample costs nothing but the postage.',
    fields: ['which:Which sample:text!', 'address:Where to send it:long-text!'],
    submit: 'Send me one',
    done: 'The sample is on the list',
  }),
  'requests/document-request': form({
    doc: 'Asks the seller for a paper that isn’t shown.',
    title: 'Ask for a document',
    text: 'Manuals, certificates and receipts can often be found.',
    fields: [
      'document:Which document:choice:Manual/Certificate/Receipt/Something else',
      'note:A note to the seller:long-text',
    ],
    submit: 'Ask for it',
    done: 'The seller knows what you need',
  }),
  'requests/made-to-order': form({
    doc: 'Asks for one made to measure.',
    title: 'Have it made for you',
    text: 'Give the measures in centimetres. The maker says what is possible.',
    fields: [
      'width:Width in cm:number!',
      'height:Height in cm:number!',
      'wishes:Your wishes:long-text',
    ],
    submit: 'Ask the maker',
    done: 'The maker has your measures',
  }),

  'drawings/marked-drawing': drawing({
    doc: 'A sketch with numbers on the parts that matter.',
    title: 'The parts at a glance',
    attribute: attribute('marked-parts', 'Parts on the drawing'),
    rows: [
      'Handle | 20 | 30 | Folds away for storage',
      'Switch | 55 | 22 | Two speeds',
      'Cable | 80 | 70 | Five metres, rolls up inside',
      'Base | 45 | 85 | Rubber feet, no scratches',
    ],
    empty: 'Nobody has drawn it yet',
  }),
  'drawings/dimensions': scene({
    doc: 'How large it is beside a person.',
    title: 'Will it fit?',
    attribute: attribute('measured-sizes', 'Sizes'),
    rows: ['As it stands | 120 | 90', 'Packed | 60 | 45'],
    empty: 'The seller hasn’t measured it',
  }),
  'drawings/floor-plan': drawing({
    doc: 'Where the rooms are.',
    title: 'Floor plan',
    attribute: attribute('rooms', 'Rooms on the plan'),
    rows: [
      'Living room | 30 | 40 | 24 m², windows to the south',
      'Kitchen | 70 | 30 | 9 m², open to the living room',
      'Bedroom | 35 | 75 | 14 m², quiet side',
      'Bath | 75 | 70 | 5 m², with a window',
    ],
    empty: 'There is no floor plan',
  }),

  'seating/seat-map': drawing({
    doc: 'Where the blocks are, seen from above.',
    title: 'Where do you sit?',
    attribute: attribute('seat-blocks', 'Blocks of seats'),
    rows: [
      'Stalls | 50 | 45 | Close to the stage, flat floor',
      'Left circle | 18 | 60 | Raised, a view from the side',
      'Right circle | 82 | 60 | Raised, a view from the side',
      'Balcony | 50 | 85 | Steep, the whole stage in view',
    ],
    empty: 'Seats are free to choose at the door',
  }),
  'seating/view-from-the-seat': pictures({
    doc: 'What one sees from each part of the house.',
    title: 'The view from there',
    attribute: attribute('seat-views', 'Views from the seats'),
    rows: [
      '/pictures/view-from-the-seat-1.jpg | From the stalls',
      '/pictures/view-from-the-seat-2.jpg | From the circle',
      '/pictures/view-from-the-seat-3.jpg | From the balcony',
    ],
    empty: 'There are no pictures of the view yet',
  }),
  'seating/price-zones': plans({
    doc: 'What a seat costs in each zone.',
    title: 'Prices by zone',
    per: 'a seat',
    best: 1,
    choose: 'Take seats here',
    path: 'purchase/checkout',
    rows: [
      'Front stalls | 68 | Close to the stage | Numbered seats; Programme included',
      'Circle | 49 | The whole stage in view | Numbered seats; Near the bar',
      'Balcony | 29 | For a smaller budget | Free choice of seat; Steep stairs',
    ],
  }),

  'previews/in-your-room': pictures({
    doc: 'How it looks among other furniture.',
    title: 'In a room',
    attribute: attribute('room-pictures', 'Pictures in a room'),
    rows: [
      '/pictures/in-your-room-1.jpg | In a bright living room',
      '/pictures/in-your-room-2.jpg | In a small study',
      '/pictures/in-your-room-3.jpg | In a hallway',
    ],
    empty: 'There are no pictures of it in a room',
  }),
  'previews/true-to-scale': scene({
    doc: 'Its size beside something everybody knows.',
    title: 'True to scale',
    attribute: attribute('true-sizes', 'Sizes to compare'),
    rows: ['This one | 80 | 110', 'The next size up | 100 | 130'],
    beside: 'A chair | 45 | 90',
    empty: 'Nobody has measured it yet',
  }),
  'previews/try-it-on': form({
    doc: 'Asks to try it before buying.',
    title: 'Try it first',
    text: 'Name a day, and the seller says when you can try it.',
    fields: ['day:Which day:date!', 'size:Your size:text'],
    submit: 'Ask to try it',
    done: 'The seller answers soon',
  }),
  'previews/before-and-after': pictures({
    doc: 'What it looked like before and after the work on it.',
    title: 'Before and after',
    attribute: attribute('restoration-pictures', 'Before and after'),
    rows: [
      '/pictures/before-and-after-1.jpg | Before the work',
      '/pictures/before-and-after-2.jpg | During the work',
      '/pictures/before-and-after-3.jpg | After the work',
    ],
    empty: 'It is just as it was made',
  }),

  'samples/sample-pages': pictures({
    doc: 'A few pages to leaf through.',
    title: 'Look inside',
    attribute: attribute('sample-pages', 'Sample pages'),
    rows: [
      '/pictures/sample-pages-1.jpg | The cover',
      '/pictures/sample-pages-2.jpg | The contents',
      '/pictures/sample-pages-3.jpg | The first chapter',
    ],
    empty: 'There are no sample pages',
  }),
  'samples/listening-samples': player({
    doc: 'A few seconds to hear.',
    title: 'Listen first',
    kind: 'audio',
    attribute: attribute('listening-samples', 'Listening samples'),
    rows: [
      'Clean tone | /samples/clean.mp3 | 0:30',
      'With the pedal | /samples/pedal.mp3 | 0:45',
      'Full volume | /samples/loud.mp3 | 0:20',
    ],
    empty: 'There is nothing to listen to',
  }),
  'samples/close-up': pictures({
    doc: 'The details up close, with every mark.',
    title: 'Up close',
    attribute: attribute('close-ups', 'Close-ups'),
    rows: [
      '/pictures/close-up-1.jpg | The corner',
      '/pictures/close-up-2.jpg | The stitching',
      '/pictures/close-up-3.jpg | The maker’s mark',
    ],
    empty: 'There are no close-ups yet',
  }),
  'samples/example-gallery': pictures({
    doc: 'What others have made with it.',
    title: 'Made with it',
    attribute: attribute('examples', 'Examples'),
    rows: [
      '/pictures/example-gallery-1.jpg | A garden bench',
      '/pictures/example-gallery-2.jpg | A shelf',
      '/pictures/example-gallery-3.jpg | A window box',
    ],
    empty: 'Nobody has shown anything yet',
  }),

  'places/what-is-nearby': map({
    from: 'listing',
    doc: 'What is close to the place.',
    title: 'What is nearby',
    attribute: attribute('nearby', 'What is nearby'),
    columns: 'name:What|distance:Distance in km:number|text:Note',
    rows: [
      'Supermarket | 0.3 | Open till ten',
      'Bus stop | 0.1 | Every fifteen minutes',
      'Park | 0.8 | With a playground',
    ],
  }),
  'places/route-map': steps({
    doc: 'How to get there, stop by stop.',
    title: 'How to get there',
    attribute: attribute('route', 'The way there'),
    rows: [
      'From the station | Take bus 12 towards the harbour',
      'At the old market | Get off and walk past the fountain',
      'At the blue gate | Ring at the second door',
    ],
    empty: 'The seller tells you the way after you book',
  }),
  'places/service-area': tags({
    doc: 'The towns the service comes to.',
    title: 'Where we come to',
    attribute: attribute('service-area', 'Towns served'),
    rows: ['Northford', 'Eastmere', 'Lower Quay', 'Harlow', 'Orrin'],
    empty: 'Ask whether we come to you',
  }),
  'places/where-it-comes-from': records({
    doc: 'The way it took before it got here.',
    title: 'Where it comes from',
    attribute: attribute('origin', 'Origin'),
    columns: 'stage:Stage|place:Place|what:What happened',
    rows: [
      'Material | Eastern forests | Oak from managed woodland',
      'Workshop | Northford | Cut and joined by hand',
      'Finish | Lower Quay | Oiled and checked',
    ],
    empty: 'Nothing is known about where it comes from',
    rowDoc: 'One stage of its way.',
  }),

  'measurements/measured-curve': chart({
    doc: 'How it behaves as the load goes up.',
    title: 'As measured',
    measure: 'Output',
    axis: 'Load',
    attribute: attribute('measured-curve', 'Measured curve'),
    rows: ['10 % | 12', '25 % | 31', '50 % | 58', '75 % | 81', '100 % | 97'],
    empty: 'Nobody has measured it',
  }),
  'measurements/benchmark': ranking({
    doc: 'How it does beside others of its kind.',
    title: 'Against the others',
    what: 'Model',
    measure: 'Points',
    attribute: attribute('benchmark', 'Benchmark results'),
    rows: ['This one | 870', 'Its forerunner | 720', 'A budget model | 540'],
    empty: 'It hasn’t been tested against others',
  }),
  'measurements/what-it-saves': calculator({
    doc: 'What using less energy is worth in a year.',
    title: 'What it saves',
    fields: [
      'saved:Energy saved a year in kWh::150:0:2000:10',
      'price:Price of one kWh:money:0.35:0.05:2:0.01',
      'years:Years of use::8:1:25:1',
    ],
    results: ['total:Saved over the years:money', 'yearly:Saved a year:money'],
    body: `const yearly = saved * price;
const total = yearly * years;`,
    other: { years: 12 },
  }),

  'proof/certificate-card': badge({
    doc: 'The certificates that come with it.',
    title: 'Certificates',
    icon: 'shield',
    attribute: attribute('certificates', 'Certificates'),
    columns: 'name:Certificate|text:What it confirms|by:Issued by|day:Day:day',
    rows: [
      'Certificate of origin | Made where the maker says | Orrin Chamber | 2026-01-12',
      'Material test | The wood is solid oak | Northford Lab | 2025-11-03',
    ],
    empty: 'There is no certificate',
  }),
  'proof/approval-marks': tags({
    doc: 'The marks of approval on the label.',
    title: 'Approval marks',
    attribute: attribute('approval-marks', 'Approval marks'),
    rows: ['CE', 'GS tested safety', 'Low emissions', 'Recycled packaging'],
    empty: 'No marks are named',
  }),
  'proof/expert-opinion': records({
    doc: 'What people who know the trade say about it.',
    title: 'What experts say',
    attribute: attribute('expert-opinions', 'Expert opinions'),
    columns: 'who:Expert|says:Opinion|grade:Grade:number',
    rows: [
      'Orrin Test House | Solid, with a weak hinge | 8',
      'A restorer | Original parts throughout | 9',
    ],
    empty: 'No expert has looked at it',
    rowDoc: 'One opinion.',
  }),
  'proof/licence-check': facts({
    doc: 'Which licence is needed, and whether the seller has one.',
    title: 'Licences',
    attribute: attribute('licence-facts', 'Licences'),
    columns: 'name:What|value:Answer',
    rows: [
      'Licence needed to use it | No',
      'Seller holds a trade licence | Yes',
      'Number checked | 11 February 2026',
    ],
  }),

  'people/person-card': facts({
    doc: 'Who will be looking after somebody.',
    title: 'Who you deal with',
    attribute: attribute('contact-person', 'Contact person'),
    columns: 'name:About|value:Answer',
    rows: [
      'Name | Robin Hale',
      'Speaks | English and German',
      'Answers within | A few hours',
    ],
  }),
  'people/team-list': shelf({
    doc: 'The people behind the offer.',
    title: 'The team',
    attribute: attribute('team', 'Team'),
    columns: 'who:Name|role:What they do|since:Since:number',
    rows: [
      'Robin Hale | Workshop lead | 2016',
      'Sam Oduya | Repairs | 2019',
      'Kim Larsen | Deliveries | 2022',
    ],
    empty: 'The seller works alone',
    rowDoc: 'Somebody in the team.',
  }),
  'people/qualifications': checklist({
    doc: 'What the people have been trained in.',
    title: 'Qualifications',
    attribute: attribute('qualifications', 'Qualifications'),
    rows: [
      'Master craftsman | yes',
      'Electrical safety | yes',
      'First aid | no',
    ],
    there: 'Held',
    missing: 'Not held',
    empty: 'No qualifications are listed',
  }),

  'seasons/month-calendar': season({
    doc: 'In which months it is in its element.',
    title: 'Through the year',
    attribute: attribute('month-rating', 'Good in these months'),
    rows: [
      'January | 0 | Too cold',
      'February | 0 | Too cold',
      'March | 1 | Early days',
      'April | 2 | Getting warmer',
      'May | 3 | Ideal',
      'June | 3 | Ideal',
      'July | 3 | Ideal',
      'August | 3 | Ideal',
      'September | 2 | Still good',
      'October | 1 | Short days',
      'November | 0 | Wet',
      'December | 0 | Too cold',
    ],
    empty: 'It is good all year round',
  }),
  'seasons/best-period': season({
    doc: 'When it is best to buy or sell it.',
    title: 'When to buy',
    now: 'best',
    words: ['Expensive', 'So-so', 'Good', 'Best time'],
    attribute: attribute('buying-months', 'Months to buy'),
    rows: [
      'January | 3 | Sales after the holidays',
      'April | 0 | Everybody wants one',
      'July | 1 | Few offers',
      'October | 2 | Prices come down',
    ],
    empty: 'The price is the same all year',
  }),
  'seasons/due-dates': records({
    doc: 'What has to be done by which day.',
    title: 'What is due when',
    attribute: attribute('due-dates', 'Due dates'),
    columns: 'day:Day:day|what:What is due|note:Note',
    rows: [
      '2026-05-01 | Yearly check | Book two weeks ahead',
      '2026-09-30 | Renew the registration | Online or at the office',
      '2027-02-15 | Warranty ends | Report faults before',
    ],
    empty: 'Nothing is due',
    rowDoc: 'One date to remember.',
  }),

  'guidance/step-guide': steps({
    doc: 'How to set it up, one step after the other.',
    title: 'Getting started',
    attribute: attribute('setup-steps', 'Steps to set up'),
    rows: [
      'Unpack | Check that all parts are there',
      'Put it together | Tighten the screws last',
      'Switch it on | Let it run for a minute before first use',
    ],
    empty: 'It is ready to use',
  }),
  'guidance/care-advice': explainer({
    doc: 'How to look after it so it lasts.',
    title: 'Look after it',
    attribute: attribute('care-advice', 'Care advice'),
    rows: [
      'Cleaning | A damp cloth is enough. No strong cleaners.',
      'Storage | Keep it dry, out of direct sun.',
      'Once a year | Oil the moving parts lightly.',
    ],
    empty: 'It needs no special care',
  }),
  'guidance/rules-and-conditions': explainer({
    doc: 'What applies when somebody takes it.',
    title: 'Rules and conditions',
    attribute: attribute('conditions', 'Conditions'),
    rows: [
      'Deposit | Paid back within five days of the return.',
      'Cancelling | Free up to two days before.',
      'Damage | Tell the seller the same day.',
    ],
    empty: 'The usual rules of the market apply',
  }),
  'guidance/warning': checklist({
    doc: 'What to watch out for before using it.',
    title: 'Please note',
    ticks: true,
    attribute: attribute('warnings', 'Warnings'),
    rows: [
      'Wear eye protection | Splinters can fly',
      'Keep children away | Sharp edges',
      'Unplug before cleaning | Danger of electric shock',
    ],
    empty: 'There is nothing to warn about',
  }),

  'progress/goal-progress': goal({
    doc: 'How many have joined in, of those it takes.',
    title: 'Group order',
    attribute: {
      name: 'joined',
      label: 'People who joined',
      type: 'number',
    },
    example: 34,
    target: 50,
    reached: 'joined',
    open: 'to go',
    complete: 'The group is full, the order goes out',
    empty: 'This one is not a group order',
  }),
  'progress/stage-tracker': checklist({
    doc: 'The stages it goes through before it is ready.',
    title: 'Where it stands',
    attribute: attribute('stages', 'Stages'),
    rows: [
      'Ordered | yes',
      'Being made | yes',
      'Quality check | no',
      'Ready | no',
    ],
    there: 'Done',
    missing: 'To come',
    empty: 'It is ready now',
  }),
  'progress/lead-time': scale({
    doc: 'How long until it can be had.',
    title: 'How long until you have it',
    attribute: {
      name: 'lead-days',
      label: 'Days until ready',
      type: 'number',
    },
    example: 12,
    unit: 'days',
    highIs: 'bad',
    levels: [
      'Right away | It is in stock | 0',
      'Soon | A few days | 3',
      'A while | Some weeks | 10',
      'Made to order | Plan well ahead | 30',
    ],
    empty: 'Ask the seller how long it takes',
  }),

  'sets/goes-well-with': shelf({
    doc: 'Things that are often taken along.',
    title: 'Goes well with',
    attribute: attribute('goes-with', 'Goes well with'),
    rows: [
      'A carrying case | Protects it on the way',
      'Spare blades | For the next year',
      'A charging stand | Always ready',
    ],
    columns: 'what:What|why:Why',
    empty: 'It needs nothing else',
  }),
  'sets/substitutes': shelf({
    doc: 'What can stand in when this one is gone.',
    title: 'Instead of this one',
    attribute: attribute('substitutes', 'Substitutes'),
    columns: 'what:What|differs:How it differs|price:About:money',
    rows: [
      'The older model | Heavier, same parts | 140',
      'A smaller size | For light work | 95',
      'Another maker | Fits the same accessories | 210',
    ],
    empty: 'There is nothing like it',
    rowDoc: 'Something that can stand in.',
  }),
  'sets/missing-from-my-set': checklist({
    doc: 'Tick off what somebody has, and see what is still missing.',
    title: 'What is still missing?',
    ticks: true,
    attribute: attribute('set-parts', 'Parts of the set'),
    rows: [
      'Base station | Part 1 of 4',
      'Two sensors | Part 2 of 4',
      'Remote control | Part 3 of 4',
      'Wall mount | Part 4 of 4',
    ],
    empty: 'It is not part of a set',
  }),
};
