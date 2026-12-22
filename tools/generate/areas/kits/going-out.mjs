/** Things to go to, to travel to and to celebrate. */
import {} from '../families/asking.mjs';
import {
  calculator,
  days,
  finder,
  picker,
  plans,
  slots,
} from '../families/choosing.mjs';
import {} from '../families/numbers.mjs';
import {
  checklist,
  explainer,
  records,
  steps,
  tags,
} from '../families/reading.mjs';
import {
  map,
  pictures,
  player,
  season,
  sizes,
  turn,
} from '../families/seeing.mjs';
import { check } from '../families/asking.mjs';
import { action } from '../families/telling.mjs';
import { card } from './families/card.mjs';
import { figure } from './families/figure.mjs';
import { plan } from './families/plan.mjs';
import { kit } from './kit.mjs';

export const GOING_OUT = {
  tickets: kit(
    `
Kind* | choice | Concert; Theatre; Football; Festival; Comedy; Musical
Day* | date | 2026-05-16; 2026-04-24; 2026-07-03
Starts at | time | 20:00; 19:30; 15:30
Doors open at | time | 18:30; 19:00
Venue* | text | Harbour Hall; Old Mint Theatre; Westbrook Stadium
City | text | Port Alder; Eastmere; Westbrook
Seat* | text | Block C, row 8, seats 14 and 15; Standing
Tickets | number | 2; 1; 4
Price printed on it | number | 68; 24; 115
Comes as | choice | On the phone; Paper; To print
May be passed on | yes | yes; no
From age | number years | 6; 0; 16
`,
    () => ({
      'seat-map': plan({
        doc: 'The blocks of the hall, seen from above, with what a seat costs in each.',
        title: 'Where do you want to sit?',
        attribute: { name: 'blocks', label: 'Blocks of the hall' },
        unit: 'm',
        rows: [
          'Stage | 10 | 0 | 20 | 7 | Nobody sits here',
          'Block A | 4 | 9 | 10 | 11 | From 118, 6 seats left',
          'Block B | 15 | 9 | 10 | 11 | From 118, sold out',
          'Block C | 26 | 9 | 10 | 11 | From 92, 14 seats left. Your seats are here',
          'Balcony | 4 | 22 | 32 | 6 | From 48, 60 seats left',
          'Standing | 4 | 29 | 32 | 5 | 35, as long as there is room',
        ],
        empty: 'You choose your place when you get there',
      }),
      'view-from-the-seat': turn({
        doc: 'What one sees from this block.',
        title: 'What you see from there',
        attribute: { name: 'seat-views', label: 'Views from the seat' },
        rows: [
          'drawn:person:260:0 | The stage, from row 8',
          'drawn:screen:260:0 | The screen on the left',
          'drawn:person:260:1 | Standing up, everybody in front stands, too',
        ],
        empty: 'Nobody has sent a picture from there yet',
      }),
      'entry-rules': explainer({
        doc: 'What to bring, what to leave at home, and who gets in.',
        title: 'Before you go',
        attribute: { name: 'entry-rules', label: 'Entry rules' },
        rows: [
          'Bags | Up to A4. Larger ones cost 3 at the cloakroom.',
          'Your ID | The name on the ticket counts. Bring something with a photo.',
          'Children | From 6 years, up to 14 with a grown-up. Ear protection is free at the door.',
          'Late? | Between two songs somebody brings you to your seat.',
          'Not allowed | Cameras with large lenses, glass bottles, umbrellas.',
        ],
        empty: 'The organiser hasn’t said what to bring',
      }),
      'ticket-transfer': steps({
        doc: 'How a ticket gets a new name.',
        title: 'How it becomes yours',
        rows: [
          'You pay | We keep the money. The seller sees only that it is there.',
          'The seller passes it on | Their code stops working at that moment.',
          'You get a new code | With your name, under “My tickets”.',
          'You go in | Only then the seller is paid.',
        ],
      }),
      'price-tiers': plans({
        doc: 'What is in each price.',
        title: 'Which ticket?',
        per: 'each',
        choose: 'Choose seats',
        path: 'kits/tickets',
        attribute: { name: 'price-tiers', label: 'Prices by block' },
        rows: [
          'Standing | 35 | You came to dance. | Any place in the back half',
          'Balcony | 48 | You like to see everything. | A numbered seat; A view over everybody',
          'Front | 118 | You want to see the strings. | A numbered seat; Rows 1 to 8; An entrance of your own',
        ],
        empty: 'There is one price for all',
      }),
      'line-up': records({
        doc: 'Who is on stage, and when.',
        title: 'Who plays when',
        attribute: { name: 'line-up', label: 'Line-up' },
        columns: 'name:On stage|time:From|what:What to expect',
        rows: [
          'Low Tide | 20:00 | Two voices and a cello',
          'The Copper Row | 21:00 | The whole new record, then the old songs',
          'After-show in the foyer | 23:00 | Records until one o’clock',
        ],
        empty: 'Nobody has said who else plays',
        rowDoc: 'Somebody on stage.',
      }),
      'venue-map': map({
        from: 'listing',
        doc: 'The hall, and how to get there and back.',
        title: 'How to get there',
        attribute: { name: 'around-the-venue', label: 'Around the venue' },
        rows: [
          'Tram stop Harbour Hall | 0.2 | Line 2, every six minutes until one o’clock',
          'Car park P3 | 0.6 | 8 for the evening, full an hour before',
          'Entrance for wheelchairs | 0.05 | On the side of the river, ring the bell',
        ],
      }),
    }),
  ),

  events: kit(
    `
Kind* | choice | Conference; Workshop; Fair; Meetup; Market; Lecture
From day* | date | 2026-04-22; 2026-05-09; 2026-06-13
To day | date | 2026-04-23; 2026-05-09
Starts at | time | 09:00; 18:30
Venue* | text | Old Mint, Westbrook; Online
People expected* | number | 320; 45; 4000
Places left | number | 84; 6; 1200
Language | language | en; de; en, es
Food included | yes | yes; no
Step-free | yes | yes; no
Recorded | yes | yes; no
For whom | text | People who run small shops; Everybody
`,
    (fact) => ({
      agenda: records({
        doc: 'What happens when, and in which room.',
        title: 'Programme',
        attribute: { name: 'agenda', label: 'Programme' },
        columns: 'name:What|time:From|room:Room|who:With',
        rows: [
          'Doors open, coffee | 08:30 | Foyer | Everybody',
          'What people buy when nobody watches | 09:15 | Large hall | Edda Marlin',
          'Photos of small things, by hand | 11:00 | Room 2 | Jonte Pike',
          'Lunch outside | 12:30 | Courtyard | Bring your neighbour',
          'Returns: the honest numbers | 14:00 | Large hall | Noor Halloran',
        ],
        empty: 'The programme isn’t out yet',
        rowDoc: 'One item of the programme.',
      }),
      speakers: records({
        doc: 'Who talks, and about what.',
        title: 'Who you will hear',
        attribute: { name: 'speakers', label: 'Speakers' },
        columns: 'name:Name|does:Does|talk:Talks about',
        rows: [
          'Edda Marlin | Watches shoppers for a living | What people buy when nobody watches',
          'Jonte Pike | Photographs jewellery | Small things, large pictures',
          'Noor Halloran | Keeps the books of 40 shops | What returns really cost',
        ],
        empty: 'Nobody has said who will speak',
        rowDoc: 'Somebody who speaks.',
      }),
      'ticket-types': plans({
        doc: 'What each ticket includes.',
        title: 'Which ticket?',
        per: 'each',
        choose: 'Register with this one',
        path: 'kits/events/register-for-an-event',
        attribute: { name: 'ticket-types', label: 'Kinds of tickets' },
        rows: [
          'Online | 29 | You can’t travel. | All talks live; Recordings for a year',
          'One day | 89 | One day is enough. | All talks of the day; Lunch and coffee',
          'Both days | 149 | You want to meet people. | All talks; Lunch and coffee; The evening on the boat; Recordings for a year',
        ],
        empty: 'There is one ticket for everybody',
      }),
      directions: map({
        from: 'listing',
        doc: 'How to find the entrance.',
        title: 'Getting there',
        attribute: { name: 'ways-to-the-event', label: 'Ways to get there' },
        rows: [
          'Central station | 0.9 | Twelve minutes on foot, always along the river',
          'Bus stop Old Mint | 0.1 | Lines 14 and 31',
          'Hotel at the bridge | 0.3 | Rooms kept free until April 1',
        ],
      }),
      'add-to-calendar': action({
        doc: 'Puts the day into a calendar.',
        icon: 'calendar',
        label: 'Put it in my calendar',
        text: 'With address and starting time. We tell you if either changes.',
        run: "this.store.send('add-to-calendar', { wants: 'calendar entry' }, this.listingId)",
        done: 'The entry is in your inbox',
      }),
      attendees: figure({
        doc: 'How many people come, beside the last time.',
        title: 'Who comes',
        value: "numberIn(listing.attributes['people-expected'])",
        with: "attributes: { 'people-expected': 320, 'people-last-time': 240 }",
        expected: 320,
        unit: 'people',
        beside: {
          label: 'Last time',
          attribute: {
            name: 'people-last-time',
            label: 'People who came last time',
            type: 'number',
          },
          example: 240,
        },
        text: 'Half of them come for the first time, so you won’t be the only one who knows nobody.',
        asks: [fact.all('People expected')],
        empty: 'Nobody knows yet how many will come',
      }),
    }),
  ),

  travel: kit(
    `
Kind* | choice | Hotel; Flight; Tour; Cruise; Holiday flat; Train
Nights* | number | 7; 3; 14
Place* | text | Saint Orla, by the sea; Hollowdale, in the mountains
From day* | date | 2026-06-06; 2026-09-12
Board | choice | Breakfast; Half board; Full board; None
Stars | number | 4; 3; 5
People | number | 2; 4; 1
Luggage | text | 23 kg and hand luggage; Hand luggage only
Cancel for free until | date | 2026-05-23; 2026-08-29
To the beach | number m | 250; 0; 1200
Transfer included | yes | yes; no
Languages at the desk | language | en, de; es, en
`,
    () => ({
      itinerary: steps({
        doc: 'The trip day by day.',
        title: 'Day by day',
        attribute: { name: 'itinerary', label: 'Day by day' },
        columns: 'when:When|title:What|text:Details',
        rows: [
          'Day 1 | Arrival | A van waits at the airport. Dinner on the terrace.',
          'Day 2 | The old town | On foot with Mara, who grew up there. Three hours.',
          'Day 3 | Free | Swim, or borrow a bicycle at the desk.',
          'Day 4 | By boat to the seals | Take a jacket. Back at four.',
          'Day 5 | Home | Breakfast at any time, the van leaves at ten.',
        ],
        empty: 'You plan the days yourself',
      }),
      'room-picker': picker({
        doc: 'Which room, with what one sees from it.',
        title: 'Which room?',
        attribute: { name: 'rooms-offered', label: 'Rooms' },
        rows: [
          'To the courtyard | 18 m², quiet, a double bed',
          'To the sea | 22 m², with a balcony',
          'For a family | 34 m², two rooms and a bunk bed',
          'Under the roof | 40 m², a bath with a view, no lift',
        ],
        empty: 'All rooms are alike',
        path: 'kits/travel/choose-a-room',
        next: 'Take this room',
      }),
      'flight-picker': picker({
        doc: 'Which flight, by time and stops.',
        title: 'Which flight?',
        attribute: { name: 'flights', label: 'Flights' },
        rows: [
          '06:10 to 08:25 | Direct, the cheapest one',
          '11:40 to 13:55 | Direct',
          '14:20 to 19:05 | One change of 70 minutes in Eastmere',
          '20:15 to 22:30 | Direct, you miss the dinner',
        ],
        empty: 'It comes without a flight',
        path: 'kits/travel',
        next: 'Build the trip with it',
      }),
      'what-is-included': checklist({
        doc: 'What the price covers, and what it doesn’t.',
        title: 'What is in the price',
        attribute: { name: 'included', label: 'What is in the price' },
        columns: 'name:What|there:Included:yes|text:Note',
        rows: [
          'Seven nights | yes | With clean towels every other day',
          'Breakfast | yes | From seven to eleven',
          'Transfer from the airport | yes | 35 minutes',
          'Lunch and dinner | no | Three good places on the same street',
          'Visitor’s tax | no | 2.20 a night, paid there',
        ],
        empty: 'Ask what the price covers',
      }),
      weather: season({
        doc: 'What the weather is like in every month.',
        title: 'When to go',
        attribute: { name: 'weather', label: 'Weather by month' },
        words: ['Stay at home', 'Bring a coat', 'Nice', 'Perfect'],
        rows: [
          'January | 0 | 9 °C, storms',
          'February | 0 | 10 °C, rain every other day',
          'March | 1 | 13 °C, first flowers',
          'April | 1 | 16 °C, empty beaches',
          'May | 2 | 20 °C, sea still cold',
          'June | 3 | 25 °C, sea 20 °C',
          'July | 2 | 30 °C, crowded',
          'August | 2 | 31 °C, very crowded',
          'September | 3 | 26 °C, sea 23 °C',
          'October | 2 | 21 °C, a shower now and then',
          'November | 1 | 15 °C, many places closed',
          'December | 0 | 11 °C, lights in the harbour',
        ],
        empty: 'Nobody has written down the weather',
      }),
      'entry-requirements': explainer({
        doc: 'Which papers one needs to get in.',
        title: 'What you need to get in',
        attribute: { name: 'entry-papers', label: 'Papers for the journey' },
        rows: [
          'ID or passport | Valid until the day you leave. For some countries, six months longer.',
          'Visa | Not for up to 90 days with an EU passport.',
          'Vaccinations | None needed. Against tetanus is always a good idea.',
          'Children | Need their own ID, and a letter if only one parent travels.',
          'Driving | Your own licence is enough. Bring a card for the deposit.',
        ],
        empty: 'Ask the embassy which papers you need',
      }),
    }),
  ),

  experiences: kit(
    `
Kind* | choice | Food; Outdoors; Craft; Culture; Water; At night
Takes* | number min | 180; 90; 420
Group up to* | number people | 8; 2; 20
Language* | language | en, es; de
From age | number years | 10; 0; 18
How hard | choice | Easy; You will sweat; For sporty people
Meets at | text | The blue door on Ferry Quay; Lighthouse car park
In the rain | choice | Takes place; Moves to another day; Moves inside
Food included | yes | yes; no
Cancel for free until | number h before | 24; 72; 2
Step-free | yes | no; yes
Guests a tour | number | 6; 2
`,
    () => ({
      'time-slot': slots({
        doc: 'When it takes place, and still has room.',
        title: 'Pick a time',
        attribute: { name: 'tour-times', label: 'When it takes place' },
        rows: [
          '2026-03-13 | 10:00; 15:00',
          '2026-03-14 | 10:00; 13:00; 16:00',
          '2026-03-15 | 11:00',
        ],
        empty: 'There is no date yet. Ask the guide',
        choose: 'Take this time',
        path: 'kits/experiences',
        rowDoc: 'A day, and when a group leaves.',
      }),
      'meeting-point': map({
        from: 'listing',
        doc: 'Where the group meets, and how to find it.',
        title: 'Where we meet',
        attribute: {
          name: 'meeting-points',
          label: 'Around the meeting point',
        },
        rows: [
          'Blue door on Ferry Quay | 0.05 | Here. Look for a red umbrella',
          'Tram stop Old Market | 0.3 | Line 2',
          'Toilets | 0.1 | In the market hall, free',
        ],
      }),
      'guide-profile': card({
        doc: 'Who shows people around.',
        title: 'Who shows you around',
        icon: 'user',
        attribute: { name: 'guide', label: 'Guide' },
        columns: 'name:Name|role:Knows about|text:About them',
        rows: [
          'Mara Quay | Fish, tides and smugglers | Went out with the boats for eleven years. Now takes people to the four kitchens she still trusts, and always runs a little late.',
        ],
        empty: 'The guide hasn’t introduced themselves yet',
      }),
      'what-to-bring': checklist({
        doc: 'What belongs in the bag. To tick off while packing.',
        title: 'What to bring',
        ticks: true,
        attribute: { name: 'what-to-bring', label: 'What to bring' },
        rows: [
          'Shoes you can walk in | The stones are wet',
          'A jacket | There is always wind at the quay',
          'Water | Half a litre is enough',
          'An empty stomach | Four stops, four plates',
        ],
        empty: 'You need nothing but yourself',
      }),
      'group-price': calculator({
        doc: 'What it costs a group, and from when a private tour is cheaper.',
        title: 'What it costs your group',
        fields: [
          'adults:Adults:people:2:1:20:1',
          'children:Children:people:0:0:20:1',
          'price:Price for an adult:money:49:1:2000:1',
          'share:Children pay:%:50:0:100:5',
          'own:A tour of your own:money:320:20:5000:10',
        ],
        results: [
          'total:For all of you:money',
          'each:For each:money',
          'cheaper:Your own tour pays from:adults',
        ],
        body: `const joined = adults * price + children * price * (share / 100);
const total = Math.min(joined, own);
const each = total / (adults + children);
const cheaper = Math.ceil(own / price);`,
        from: { field: 'price', value: 'listing.price.amount' },
        other: { adults: 12 },
      }),
    }),
  ),

  performers: kit(
    `
Kind* | choice | Band; DJ; Magician; Speaker; Dancer; Clown; Solo musician
Plays for* | text | Weddings and parties; Companies; Children
People on stage* | number | 4; 1; 9
Plays for how long | number min | 120; 45; 300
Fee from* | number | 1400; 350; 6000
Lives in | text | Westbrook; Rivermouth
Travels up to | number km | 300; 50; 1000
Languages | language | en, de; es
Brings own sound | yes | yes; no
Room needed on stage | text | 4 × 3 m; 2 × 2 m
Shows a year | number | 60; 12; 140
Cost of a kilometre | number | 0.6; 0.45
`,
    (fact) => ({
      'sample-set': player({
        doc: 'How a whole evening with them sounds.',
        title: 'Hear them',
        kind: 'audio',
        attribute: { name: 'sample-set', label: 'Recordings' },
        rows: [
          'First dance, slowly | /demo/sample.wav | 3:10',
          'Eleven at night | /demo/sample.wav | 4:25',
          'Last song | /demo/sample.wav | 2:58',
        ],
        empty: 'They haven’t uploaded a recording yet',
      }),
      availability: days({
        doc: 'Which evenings are still free.',
        title: 'Are they free?',
        attribute: {
          name: 'booked-evenings',
          label: 'Evenings they are booked',
        },
        rows: [
          '2026-03-13 | 2026-03-14',
          '2026-03-20 | 2026-03-21',
          '2026-04-04 | 2026-04-04',
        ],
        choose: 'Ask for this evening',
        path: 'kits/performers',
      }),
      'technical-needs': checklist({
        doc: 'What has to be there when they arrive. To tick off with the venue.',
        title: 'What the stage needs',
        ticks: true,
        attribute: { name: 'technical-needs', label: 'What the stage needs' },
        rows: [
          'Two sockets of their own | Not the ones of the kitchen',
          'A stage of 4 × 3 m | Dry, and level',
          'Light from the front | Two lamps are enough',
          'A room to change | With a mirror and water',
          'Parking for a van | From four in the afternoon',
        ],
        empty: 'They bring everything themselves',
      }),
      repertoire: tags({
        doc: 'What they play.',
        title: 'What they play',
        icon: 'play',
        attribute: { name: 'repertoire', label: 'What they play' },
        rows: [
          'Soul of the sixties',
          'Swing for dinner',
          'Everything with a chorus',
          'Waltz, on request',
          'One song of your choice',
        ],
        empty: 'Ask them what they play',
      }),
      'travel-cost': fact.asks(
        calculator({
          doc: 'What it costs that they come, and stay overnight.',
          title: 'What the journey costs',
          fields: [
            'distance:Distance, one way:km:120:0:1500:5',
            'rate:Cost of a kilometre:money:0.6:0.1:3:0.05',
            'people:People on stage:people:4:1:30:1',
            'night:A hotel room:money:85:0:400:5',
          ],
          results: [
            'total:Together:money',
            'driving:Of that, driving:money',
            'hotel:Of that, hotel:money',
          ],
          how: 'From 150 km on they stay overnight, two in a room.',
          body: `const driving = distance * 2 * rate;
const hotel = distance > 150 ? Math.ceil(people / 2) * night : 0;
const total = driving + hotel;`,
          from: fact.start('Cost of a kilometre', 'rate'),
          other: { distance: 260 },
        }),
        'Cost of a kilometre',
        'People on stage',
      ),
    }),
  ),

  weddings: kit(
    `
Kind* | choice | Venue; Dress; Photographer; Catering; Rings; Flowers; Music
Style* | choice | Classic; Boho; Country; Modern; By the sea
Guests up to* | number | 120; 40; 300
Price for a guest* | number | 95; 60; 180
Free on Saturdays | choice | A few left; Many; None this year
Booked ahead | number months | 12; 4; 18
Overnight stays | number | 24; 0; 80
Outside possible | yes | yes; no
Music until | time | 03:00; 23:00
Own caterer allowed | yes | no; yes
Deposit | percentage | 30; 20
`,
    (fact) => ({
      'budget-planner': fact.asks(
        calculator({
          doc: 'Where the money goes, from the food to the rings.',
          title: 'What will it cost?',
          fields: [
            'guests:Guests:people:80:2:400:1',
            'meal:Food and drink for each:money:95:10:500:5',
            'venue:Venue:money:3200:0:50000:100',
            'clothes:Clothes and rings:money:3000:0:50000:100',
            'photos:Photos and music:money:2800:0:30000:100',
            'spare:For what nobody thinks of:%:10:0:40:1',
          ],
          results: [
            'total:The whole day:money',
            'food:Of that, food and drink:money',
            'perGuest:For each guest:money',
          ],
          body: `const food = guests * meal;
const total = (food + venue + clothes + photos) * (1 + spare / 100);
const perGuest = total / guests;`,
          from: fact.start('Price for a guest', 'meal'),
          hint: 'Ten guests fewer save more than any discount.',
          other: { guests: 50 },
        }),
        'Price for a guest',
      ),
      'supplier-shortlist': checklist({
        doc: 'Who still has to be found, in the order they get booked up.',
        title: 'Who you still need',
        ticks: true,
        rows: [
          'Venue | 12 months before',
          'Registry office or celebrant | 10 months before',
          'Photographer | 10 months before',
          'Music | 9 months before',
          'Dress and suit | 8 months before',
          'Flowers | 4 months before',
          'Cake | 3 months before',
        ],
      }),
      'guest-count': fact.asks(
        calculator({
          doc: 'How many will really come, and how many tables that makes.',
          title: 'How many will come?',
          fields: [
            'invited:Invited:people:110:2:600:1',
            'far:Of them from far away:people:30:0:600:1',
            'children:Children:people:12:0:100:1',
            'table:Seats at a table:people:8:4:14:1',
            'room:Room for:people:120:10:600:5',
          ],
          results: [
            'coming:Will come, most likely:people',
            'tables:Tables:tables',
            'left:Seats left:seats',
          ],
          how: 'Nine in ten people from around come, and seven in ten from far away.',
          body: `const near = Math.max(0, invited - far);
const coming = Math.round(near * 0.9 + Math.min(far, invited) * 0.7);
const tables = Math.ceil((coming - Math.min(children, coming)) / table) + (children > 5 ? 1 : 0);
const left = Math.max(0, room - coming);`,
          from: fact.start('Guests up to', 'room'),
          other: { invited: 60, far: 10 },
        }),
        'Guests up to',
      ),
      'mood-board': pictures({
        doc: 'Pictures of real weddings with it.',
        title: 'How others did it',
        attribute: { name: 'mood-board', label: 'Pictures of weddings' },
        rows: [
          'drawn:plate:20:0 | A long table under the trees',
          'drawn:plant:110:0 | Eucalyptus and peach roses',
          'drawn:ring:45:0 | Rings on a book of poems',
          'drawn:landscape:200:0 | The last light over the bay',
        ],
        empty: 'Nobody has shared pictures yet',
      }),
      'date-check': check({
        doc: 'Whether a day is still free.',
        title: 'Is your day still free?',
        ask: 'Your day, such as 13 June',
        attribute: { name: 'free-days', label: 'Days that are free' },
        columns: 'name:Day|note:Note',
        rows: [
          'Saturday 13 June | The last Saturday in June.',
          'Friday 26 June | 15 % less than on a Saturday.',
          'Saturday 5 September | Free, and usually still warm.',
          'Saturday 10 October | Free.',
        ],
        examples: ['13 June', '5 September'],
        fits: 'Yes, {answer} is still free.',
        fails: '{answer} is taken, or not open yet. Ask for others.',
        empty: 'Ask which days are free',
      }),
    }),
  ),

  'party-and-costumes': kit(
    `
Kind* | choice | Costume; Decoration; Tableware; Games; Sound and light
Theme* | choice | Pirates; Space; The twenties; Jungle; Halloween; Unicorns
Size* | size | M; S; L; XL; 104; 116; 128; 140
For how many* | number people | 8; 1; 30
For hire | yes | yes; no
Price for a day | number | 18; 5; 90
Washed after every party | yes | yes; no
Used again | yes | yes; no
Includes | tags | Coat, Hat, Belt; Plates, Cups, Napkins
Needs power | yes | no; yes
`,
    (fact) => ({
      'theme-match': finder({
        doc: 'Finds a theme from who comes and how much time one has.',
        title: 'Which theme?',
        questions: [
          'Who is coming? | Small children; Teenagers; Grown-ups',
          'How much do they dress up? | Hardly; A hat is fine; All the way',
          'When is it? | Tomorrow; Next week; Next month',
        ],
        advice: [
          'Jungle | Paint a few faces, hang up some leaves. Done in an hour.',
          'Pirates | A hat and a scarf are a costume. The treasure is quickly buried.',
          'The twenties | Needs time and pearls, and looks great in pictures.',
        ],
        path: 'kits/party-and-costumes',
        linkLabel: 'Plan the party',
      }),
      'guest-quantities': fact.asks(
        calculator({
          doc: 'How many packs, drinks and pizzas a party takes.',
          title: 'How much of everything?',
          fields: [
            'guests:Guests:people:14:1:200:1',
            'hours:Hours:h:4:1:12:1',
            'pack:One pack is for:people:8:1:50:1',
          ],
          results: [
            'packs:Packs of this:packs',
            'drinks:Drinks:l',
            'pizzas:Pizzas:pizzas',
          ],
          body: `const packs = Math.ceil(guests / pack);
const drinks = Math.ceil(guests * hours * 0.3);
const pizzas = Math.ceil(guests * 0.6);`,
          from: fact.start('For how many', 'pack'),
          hint: 'Three people always bring somebody along.',
          other: { guests: 40 },
        }),
        'For how many',
      ),
      'costume-size-guide': sizes({
        doc: 'Which costume size fits whom.',
        title: 'Which size?',
        columns: 'size:Size|height:Height in cm|chest:Chest in cm|age:Usually',
        rows: [
          '104 | 98 to 104 | 55 to 57 | 3 to 4 years',
          '116 | 110 to 116 | 58 to 60 | 5 to 6 years',
          '128 | 122 to 128 | 62 to 65 | 7 to 8 years',
          'S | 160 to 168 | 84 to 90 | Teenagers and slim adults',
          'M | 169 to 177 | 91 to 98 | Most adults',
          'L | 178 to 185 | 99 to 107 | Tall or broad',
        ],
      }),
      'hire-or-buy': plans({
        doc: 'Whether to hire it for a night or to keep it.',
        title: 'Hire it or keep it?',
        per: 'altogether',
        choose: 'Do it like this',
        path: 'kits/party-and-costumes',
        rows: [
          'For a night | 18 | You wear it once. | Washed and pressed; Bring it back within three days',
          'For a week | 32 | There are two parties. | Washed and pressed; Bring it back within ten days',
          'To keep | 64 | Somebody at home loves it. | Washed and pressed; Yours; We buy it back for a third',
        ],
      }),
    }),
  ),
};
