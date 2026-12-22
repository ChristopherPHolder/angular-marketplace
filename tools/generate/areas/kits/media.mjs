/** Things to play, read, hear, learn and download. */
import { check, form } from '../families/asking.mjs';
import { calculator, picker, plans, slots } from '../families/choosing.mjs';
import { chart, match, ranking, scale } from '../families/numbers.mjs';
import {
  checklist,
  explainer,
  facts,
  records,
  steps,
  tags,
} from '../families/reading.mjs';
import { pictures, player } from '../families/seeing.mjs';
import { badge } from '../families/telling.mjs';
import { card } from './families/card.mjs';
import { kit } from './kit.mjs';

export const MEDIA = {
  games: kit(
    `
Plays on* | choice | Computer; Console; Handheld; Phone; Board
Kind* | choice | Adventure; Racing; Strategy; Puzzle; Sport; Role play
From age* | number years | 12; 6; 16; 18
Players | text | 1 to 4; 1; 2 to 6
Hours for the story | number h | 24; 8; 70
Comes as | choice | Disc; Cartridge; Download code; Box
Edition | choice | Standard; Deluxe; Collector’s
Languages | language | en, de, es; en
Out since | date | 2025-03-14; 2021-11-05
Played before | yes | yes; no
Needs the internet | yes | no; yes
`,
    () => ({
      'system-requirements': checklist({
        doc: 'What a computer needs to run it. To tick off what one has.',
        title: 'Will it run on yours?',
        ticks: true,
        attribute: { name: 'system-needs', label: 'What it needs' },
        rows: [
          'Processor with 6 cores | From about 2019 on',
          '16 GB of memory | With 8 GB it stutters in towns',
          'Graphics card with 6 GB | For 60 pictures a second at 1080p',
          '80 GB free on a fast drive | Loading takes three times as long on a hard disk',
        ],
        empty: 'The seller hasn’t said what it needs',
      }),
      'age-rating': badge({
        doc: 'From which age, and why.',
        title: 'Age rating',
        attribute: { name: 'age-ratings', label: 'Age rating' },
        rows: [
          'From 12 years | Some fighting with swords, no blood, a scary cave',
          'Chat can be switched off | Parents find it under “Family”',
          'Things to buy inside | Only clothes. Nothing that makes you stronger',
        ],
        empty: 'It has no age rating',
      }),
      trailer: player({
        doc: 'Two minutes that show what it is about.',
        title: 'Trailer',
        attribute: { name: 'trailers', label: 'Trailers' },
        rows: [
          'Official trailer | /demo/tour.mp4 | 2:04',
          'How it was made | /demo/tour.mp4 | 6:30',
        ],
        empty: 'There is no trailer',
      }),
      'gameplay-clips': player({
        doc: 'How it really looks while somebody plays.',
        title: 'Somebody plays it',
        attribute: { name: 'gameplay', label: 'Recordings of the game' },
        rows: [
          'The first ten minutes | /demo/tour.mp4 | 10:12',
          'Fighting the lighthouse keeper | /demo/tour.mp4 | 3:41',
          'Building a village | /demo/tour.mp4 | 5:20',
        ],
        empty: 'Nobody has recorded it yet',
      }),
      'edition-comparison': plans({
        doc: 'What is in the more expensive boxes.',
        title: 'Which edition?',
        per: 'once',
        choose: 'Take this one',
        path: 'kits/games',
        rows: [
          'Standard | 49 | You want to play. | The game',
          'Deluxe | 69 | You already know you love it. | The game; Two more chapters; Music',
          'Collector’s | 149 | You have a shelf for it. | The game; Two more chapters; Music; Metal case; Printed map; Figure of 18 cm',
        ],
      }),
      'play-time': facts({
        doc: 'How long people play until the end.',
        title: 'How long it takes',
        attribute: { name: 'play-times', label: 'How long it takes' },
        rows: [
          'Only the story | 24 hours',
          'With side tasks | 41 hours',
          'Everything there is | 76 hours',
          'One evening | About two chapters',
        ],
        empty: 'Nobody has said how long it takes',
      }),
    }),
  ),

  software: kit(
    `
Runs on* | choices | Windows; Mac; Linux; Web; Phone > Windows, Mac, Web; Web, Phone
Licence* | choice | A year; A month; Forever; Open source
Seats included* | number | 5; 1; 25
Version | text | 8.2; 2026.1; 3.14
Languages | language | en, de, fr; en
Data is kept in | choice | The EU; Your own servers; The US
Try it for | number days | 30; 14; 0
Support | choice | E-mail; Phone; Day and night; Forum
Works without internet | yes | yes; no
Exports as | tags | CSV, PDF, JSON; PDF
`,
    (fact) => ({
      'plan-comparison': plans({
        doc: 'What is in each plan.',
        title: 'Which plan?',
        per: 'a month for each person',
        choose: 'Try it',
        path: 'kits/software',
        rows: [
          'Alone | 9 | You work on your own. | 3 projects; 10 GB; Help by e-mail',
          'Team | 19 | You share your work. | Unlimited projects; 1 TB; Help by e-mail; Roles and rights',
          'Company | 39 | Somebody asks about security. | Unlimited projects; 5 TB; Help day and night; Roles and rights; Single sign-on; Audit log',
        ],
      }),
      'licence-picker': picker({
        doc: 'How the licence works, and who may use it.',
        title: 'Which licence?',
        rows: [
          'For one person | On up to three of their devices',
          'For one device | Whoever sits in front of it may use it',
          'For so many at once | Ten people share three places',
          'For the whole house | Everybody with your e-mail address',
        ],
        path: 'kits/software',
        next: 'Try it with this licence',
      }),
      'release-notes': records({
        doc: 'What changed with every version.',
        title: 'What is new',
        attribute: { name: 'releases', label: 'Versions' },
        columns: 'day:Day:day|version:Version|change:What changed',
        rows: [
          '2026-02-17 | 8.2 | Dark mode, and tables twice as fast',
          '2025-11-04 | 8.1 | Comments in the margin',
          '2025-08-20 | 8.0 | New file format. Old files still open',
          '2025-04-02 | 7.9 | Only repairs',
        ],
        empty: 'There are no notes about versions',
        rowDoc: 'One version, and what changed with it.',
      }),
      'demo-access': form({
        doc: 'Asks for an account to look around with.',
        title: 'Look around first',
        text: 'You get an account full of made-up data, for two weeks. Nothing to install, nothing to cancel.',
        fields: [
          'email:Work e-mail:email!',
          'team:How many are you?:choice!:Just me/2 to 10/11 to 100/More',
          'use:What do you want to try?:long-text',
        ],
        submit: 'Send me the access',
        done: 'Look into your inbox in a minute',
      }),
      integrations: tags({
        doc: 'What it talks to.',
        title: 'Works together with',
        icon: 'link',
        attribute: { name: 'integrations', label: 'Works together with' },
        rows: [
          'Calendars',
          'E-mail',
          'Spreadsheets',
          'Bookkeeping',
          'Single sign-on',
          'Webhooks',
          'Cloud storage',
        ],
        empty: 'It works on its own',
      }),
      'seat-calculator': fact.asks(
        calculator({
          doc: 'What it costs for a whole team, by month and by year.',
          title: 'What it costs your team',
          fields: [
            'seats:People:people:12:1:500:1',
            'included:Of them included:people:5:0:100:1',
            'price:For everybody else, a month:money:19:1:200:1',
            'yearly:Less if you pay for a year:%:15:0:50:1',
          ],
          results: [
            'year:For a year:money',
            'monthly:Paid month by month, a year:money',
            'saved:You save:money',
          ],
          body: `const monthly = Math.max(0, seats - included) * price * 12;
const saved = (monthly * yearly) / 100;
const year = monthly - saved;`,
          from: fact.start('Seats included', 'included'),
          other: { seats: 40 },
        }),
        'Seats included',
      ),
    }),
  ),

  books: kit(
    `
Author* | text | Ines Marlowe; Tobias Fenn; Ada Quill
Published in* | year | 2021; 1964; 2008
Publisher | text | Lantern Press; Harbour Books
Language* | language | en; de; es
Pages | number | 412; 168; 96
Binding* | choice | Hardback; Paperback; Leather; E-book; Audiobook
Edition | text | First; 7th, revised; Signed first
ISBN | text | 978-0-00-000000-2; 978-0-00-000001-9
Series | text | The Tide Books, part 2; None
For readers from | number years | 14; 6; 16
Condition | choice | Like new; New; Read once; Well read; Missing pages
Notes inside | choice | None; Pencil; Ink; Signed by the author
Weight | weight | 540 g; 210 g; 1.9 kg
`,
    (fact) => ({
      'look-inside': pictures({
        doc: 'Pages of this very copy.',
        title: 'Look inside',
        attribute: { name: 'pages-shown', label: 'Pages to show' },
        rows: [
          'drawn:book:30:0 | The title page, with a stamp from 1974',
          'drawn:book:30:1 | The first page of chapter one',
          'drawn:landscape:40:0 | A map printed on both inner covers',
        ],
        empty: 'The seller shows no pages',
      }),
      'edition-picker': picker({
        doc: 'The same book as paper, file or recording.',
        title: 'How do you want to read it?',
        attribute: { name: 'editions', label: 'Editions' },
        rows: [
          'Paperback | 412 pages, fits a coat pocket',
          'Hardback | Thread-sewn, stays open on the table',
          'E-book | On your devices in a minute',
          'Audiobook | 11 hours, read by the author',
        ],
        empty: 'There is only this one',
        path: 'kits/books',
        next: 'Read a sample first',
      }),
      'author-card': card({
        doc: 'Who wrote it, and what else.',
        title: 'Who wrote it',
        icon: 'user',
        attribute: { name: 'about-the-author', label: 'About the author' },
        columns: 'name:Name|role:Known for|text:About them',
        rows: [
          'Ines Marlowe | Four novels about the sea | Grew up in a lighthouse, worked as a ship’s cook, and has written every morning since. Lives in Port Alder with two dogs.',
        ],
        empty: 'Nobody has written about the author yet',
      }),
      'reading-level': scale({
        doc: 'For which age and how much practice it was written.',
        title: 'Who can read it?',
        ...fact('For readers from'),
        unit: 'years and older',
        highIs: 'neither',
        levels: [
          'To read aloud | Many pictures, a few words | 0',
          'First readers | Short sentences, large letters | 6',
          'Children | Chapters to read in one evening | 9',
          'Teenagers | Long story, serious subjects now and then | 12',
          'Adults | Written for grown-ups | 16',
        ],
        empty: 'The seller hasn’t said for whom it is',
      }),
      'series-order': steps({
        doc: 'Which part comes first, and where this one belongs.',
        title: 'The whole series',
        attribute: { name: 'series-parts', label: 'Parts of the series' },
        columns: 'when:Year|title:Title|text:What it is about',
        rows: [
          '2018 | Low Water | A drowned village comes back for one night.',
          '2021 | Slack Tide | This one. The night the lighthouse stayed dark.',
          '2024 | High Water | Twenty years later, everybody returns.',
        ],
        empty: 'It stands on its own',
      }),
    }),
  ),

  records: kit(
    `
Artist* | text | The Copper Row; Mira Solstice; Quartet Nine
Pressed in* | year | 1973; 2019; 1991
Format* | choice | LP; Double LP; Single; EP; CD; Cassette
Speed | choice | 33; 45; 78
Label | text | Harbour Sound; Juniper Records
Catalogue number | text | HS 2041; JR-118
Vinyl* | choice | Near mint; Mint; Very good; Good; Poor
Sleeve | choice | Very good; Mint; Near mint; Good; Poor
Colour | colour | Black; Clear blue
Weight | number g | 180; 140
Kind of music | choice | Jazz; Rock; Soul; Folk; Classical; Electronic
Inner sleeve | yes | yes; no
`,
    (fact) => ({
      'track-list': records({
        doc: 'Every song, with its side and length.',
        title: 'Track list',
        attribute: { name: 'tracks', label: 'Tracks' },
        columns: 'track:Title|side:Side|length:Length',
        rows: [
          'Ferry at Six | A1 | 4:12',
          'Lantern Way | A2 | 3:48',
          'A Room Above the Bakery | A3 | 6:05',
          'Salt | B1 | 5:21',
          'The Last Tram | B2 | 9:40',
        ],
        empty: 'The seller hasn’t listed the tracks',
        rowDoc: 'One track.',
      }),
      'pressing-details': facts({
        doc: 'Which pressing it is. Collectors look at the run-out groove.',
        title: 'Which pressing it is',
        attribute: { name: 'pressing', label: 'Pressing' },
        rows: [
          'Pressing | First, 1973',
          'Pressed at | Westbrook plant',
          'In the run-out groove | HS-2041-A1, scratched by hand',
          'Mixed in | Stereo',
          'Barcode | None, so from before 1980',
        ],
        empty: 'The seller hasn’t looked at the run-out groove',
      }),
      'sleeve-grading': scale({
        doc: 'How well sleeve and corners survived.',
        title: 'The sleeve',
        ...fact('Sleeve'),
        levels: [
          'Poor | Torn or taped',
          'Good | Ring wear and a split seam',
          'Very good | Slight ring wear, sharp corners',
          'Near mint | You have to look for marks',
          'Mint | As from the shop, maybe still sealed',
        ],
      }),
      'audio-preview': player({
        doc: 'Recorded from this very record, crackle and all.',
        title: 'Hear this copy',
        kind: 'audio',
        attribute: { name: 'needle-drops', label: 'Recorded from this copy' },
        rows: [
          'Ferry at Six, the start | /demo/sample.wav | 0:30',
          'The Last Tram, the end | /demo/sample.wav | 0:30',
        ],
        empty: 'The seller hasn’t recorded it',
      }),
      discography: records({
        doc: 'What else the artist made.',
        title: 'More by them',
        attribute: { name: 'discography', label: 'Discography' },
        columns: 'title:Title|year:Year|note:Worth knowing',
        rows: [
          'Copper Row | 1971 | The first one, recorded in two nights',
          'Ferry at Six | 1973 | This one',
          'Live at the Mole | 1975 | With a guest on trumpet',
          'Slow Harbour | 1982 | After a long break',
        ],
        empty: 'Nobody has listed their other records',
        rowDoc: 'One record of the same artist.',
      }),
    }),
  ),

  courses: kit(
    `
Subject* | text | Bookkeeping; Watercolours; Spanish for beginners
Level* | choice | Beginner; Some practice; Advanced
Hours* | number h | 24; 6; 80
Lessons | number | 32; 8; 60
Where* | choice | Online at any time; Online at fixed times; In a classroom
Language | language | en; de; es
Certificate | yes | yes; no
Access for | number months | 12; 3; 24
Next start | date | 2026-04-13; 2026-05-04
People in a group | number | 12; 1; 200
Homework | choice | A little; None; Every week
`,
    () => ({
      curriculum: explainer({
        doc: 'What one learns, chapter by chapter.',
        title: 'What you will learn',
        attribute: { name: 'chapters', label: 'Chapters' },
        rows: [
          '1. Where the money goes | Receipts, accounts, and why both sides are always equal. 6 lessons.',
          '2. Your first month | We book everything a small bakery buys and sells. 9 lessons.',
          '3. Taxes without fear | Forms, dates, and what you can leave to somebody else. 8 lessons.',
          '4. Reading the numbers | Is the shop doing well? You will know in five minutes. 9 lessons.',
        ],
        empty: 'The teacher hasn’t written down the chapters',
      }),
      instructor: card({
        doc: 'Who teaches, and what they have done.',
        title: 'Who teaches',
        icon: 'user',
        attribute: { name: 'teacher', label: 'Teacher' },
        columns: 'name:Name|role:Does|text:About them',
        rows: [
          'Noor Halloran | Bookkeeper, teaching since 2012 | Has kept the books of 40 small shops, and explains with biscuits instead of formulas. Answers every question within a day.',
        ],
        empty: 'The teacher hasn’t introduced themselves yet',
      }),
      'lesson-preview': player({
        doc: 'A whole lesson to try.',
        title: 'Try a lesson',
        attribute: { name: 'free-lessons', label: 'Lessons to try' },
        rows: [
          'Lesson 1: a shoebox of receipts | /demo/tour.mp4 | 7:20',
          'Lesson 7: the bakery buys an oven | /demo/tour.mp4 | 11:05',
        ],
        empty: 'There is no lesson to try yet',
      }),
      certificate: badge({
        doc: 'What one gets at the end, and who accepts it.',
        title: 'Your certificate',
        icon: 'check',
        attribute: { name: 'course-certificates', label: 'Certificates' },
        columns: 'name:Certificate|text:What it is worth|by:From',
        rows: [
          'Bookkeeping, basic level | Counts as 24 hours of further training | Harbour Academy',
          'Exam on request | Two hours, with a grade | Harbour Academy',
        ],
        empty: 'There is no certificate for this one',
      }),
      'start-dates': slots({
        doc: 'When the next groups start.',
        title: 'Next groups',
        attribute: { name: 'group-starts', label: 'When groups start' },
        rows: [
          '2026-04-13 | 18:00; 20:00',
          '2026-04-15 | 09:30',
          '2026-05-04 | 18:00',
        ],
        empty: 'You can start whenever you like',
        choose: 'Ask for a place',
        path: 'listing/questions/ask-the-seller',
        rowDoc: 'A day on which groups start, and the times they meet.',
      }),
      'skills-gained': tags({
        doc: 'What one can do afterwards.',
        title: 'What you can do afterwards',
        attribute: { name: 'skills-gained', label: 'What one can do then' },
        rows: [
          'Keep the books of a small shop',
          'File a tax return',
          'Read a balance sheet',
          'Plan the money for a year',
          'Talk to an accountant',
        ],
        empty: 'The teacher hasn’t written down what you can do then',
      }),
    }),
  ),

  'digital-files': kit(
    `
Kind* | choice | Photo; Drawing; Font; Template; Sound; 3D model; Video
File size* | text | 48 MB; 2.1 GB; 340 KB
Resolution* | text | 6000 × 4000; Vector; 4K
Licence* | choice | For one project; Private; For everything; Editorial only
Opens with | text | Any drawing program; Any office program
Downloads allowed | number | 5; 3; 10
Version | text | 1.4; 2.0
Changed on | date | 2026-01-20; 2025-06-11
Free updates | yes | yes; no
Made with help of AI | yes | no; yes
Layers | yes | yes; no
`,
    () => ({
      'licence-terms': plans({
        doc: 'What one may do with the file.',
        title: 'What you may do with it',
        per: 'once',
        choose: 'Take this licence',
        path: 'listing/details',
        rows: [
          'Private | 9 | For your wall, your school, your friends. | Print it; Change it',
          'One project | 39 | For one client or one product. | Print it; Change it; Sell it as part of something, up to 5,000 times',
          'Everything | 190 | For a company that uses it often. | Print it; Change it; Sell it as part of something, without a limit; Everybody in the team',
        ],
      }),
      'file-formats': tags({
        doc: 'As what it can be downloaded.',
        title: 'File formats',
        icon: 'file',
        attribute: { name: 'file-formats', label: 'File formats' },
        rows: [
          'SVG',
          'PDF, ready to print',
          'PNG without background',
          'PSD with layers',
          'EPS',
        ],
        empty: 'It comes in one format',
      }),
      'watermarked-preview': pictures({
        doc: 'The files in small, with a mark across them.',
        title: 'What you get',
        attribute: { name: 'previews', label: 'Previews with a watermark' },
        rows: [
          'drawn:frame:200:0 | The poster, portrait, with a watermark',
          'drawn:frame:200:1 | The same poster, landscape',
          'drawn:screen:260:0 | All 24 icons on one sheet',
        ],
        empty: 'There is no preview',
      }),
      'download-access': steps({
        doc: 'What happens between paying and opening the file.',
        title: 'How you get it',
        rows: [
          'You pay | The link is there at once, and in your e-mail.',
          'You download it | As often as the licence allows. Keep a copy.',
          'You unpack it | Every format has its own folder.',
          'It gets better | New versions show up under your downloads.',
        ],
      }),
      'version-history': records({
        doc: 'What was changed since it is on sale.',
        title: 'What changed',
        attribute: { name: 'file-versions', label: 'Versions of the file' },
        columns: 'day:Day:day|version:Version|change:What changed',
        rows: [
          '2026-01-20 | 1.4 | Twelve more icons',
          '2025-09-02 | 1.3 | Lines are a little thicker, for small sizes',
          '2025-03-15 | 1.0 | The first one',
        ],
        empty: 'It is still the first version',
        rowDoc: 'One version of the file.',
      }),
    }),
  ),

  websites: kit(
    `
Kind* | choice | Shop; Blog; App; Community; Service; Only the name
Online since* | year | 2017; 2022; 2010
Profit a month* | number | 2400; 350; 11800
Income a month | number | 4100; 520; 23500
Visitors a month* | number | 48200; 6100; 310000
Costs a month | number | 310; 45; 5400
Hours of work a week | number h | 6; 2; 35
Newsletter readers | number | 8900; 0; 41000
Name ends with | choice | .com; .shop; .app; .org
Staff | number | 0; 1; 4
Stock included | yes | yes; no
`,
    () => ({
      'traffic-proof': chart({
        doc: 'How many people came, month by month, read from the statistics.',
        title: 'Visitors',
        measure: 'Visitors',
        axis: 'Month',
        attribute: { name: 'traffic', label: 'Visitors a month' },
        rows: [
          'September | 39800',
          'October | 41200',
          'November | 58900',
          'December | 63400',
          'January | 45100',
          'February | 48200',
        ],
        empty: 'The seller hasn’t shown the statistics yet',
      }),
      'income-proof': chart({
        doc: 'What it earned, month by month, after returns.',
        title: 'What it earned',
        measure: 'Income',
        axis: 'Month',
        unit: 'money',
        attribute: { name: 'monthly-income', label: 'Income a month' },
        rows: [
          'September | 3600',
          'October | 3900',
          'November | 6200',
          'December | 7100',
          'January | 3800',
          'February | 4100',
        ],
        empty: 'The seller hasn’t shown the income yet',
      }),
      'transfer-steps': steps({
        doc: 'How a website moves from one owner to the next.',
        title: 'How it changes hands',
        rows: [
          'You agree on a price | We keep the money until you have everything.',
          'The name moves | Takes up to five days.',
          'Code and data follow | With a list of every account and password.',
          'You test it | Seven days, with the seller beside you.',
          'The seller gets the money | And answers questions for another month.',
        ],
      }),
      'keyword-value': ranking({
        doc: 'What people search for before they land here.',
        title: 'Found for these words',
        what: 'Words',
        measure: 'Visitors a month',
        attribute: { name: 'keywords', label: 'Found for these words' },
        rows: [
          'wool socks for hiking | 6400',
          'darning a hole | 5100',
          'how to wash wool | 3900',
          'gift for knitters | 1200',
        ],
        empty: 'The seller hasn’t said how people find it',
      }),
      'technology-used': tags({
        doc: 'What it is built with.',
        title: 'Built with',
        icon: 'settings',
        attribute: { name: 'technology', label: 'Technology' },
        rows: [
          'Open source shop system',
          'Hosted in the EU',
          'Newsletter tool',
          'Payment by card and invoice',
          'No code of its own',
        ],
        empty: 'The seller hasn’t said what it is built with',
      }),
    }),
  ),

  instruments: kit(
    `
Kind* | choice | Guitar; Piano; Violin; Saxophone; Drums; Synthesizer; Flute
Made in* | year | 2004; 1978; 2020
Maker | text | Harbour Strings; Orrin; Built by a luthier in Lindenau
Level* | choice | Some practice; Beginner; Concert
Body | choice | Spruce and rosewood; Mahogany; Maple; Brass; Plastic
Size | choice | Full size; Three quarters; Half
Left-handed | yes | no; yes
Last set up | date | 2025-10-02; 2023-05-20
Case included | yes | yes; no
Repairs | text | None; A crack in the top, repaired in 2016
Tuned to | text | 440 Hz; 442 Hz
Serial number | serial-number | HS-040917; OR-78221
`,
    () => ({
      'sound-sample': player({
        doc: 'This very instrument, played softly and loudly.',
        title: 'How it sounds',
        kind: 'audio',
        attribute: { name: 'sound-samples', label: 'Recordings of it' },
        rows: [
          'Played with fingers | /demo/sample.wav | 0:48',
          'Played with a pick | /demo/sample.wav | 0:36',
          'Every open string | /demo/sample.wav | 0:15',
        ],
        empty: 'The seller hasn’t recorded it yet',
      }),
      playability: match({
        doc: 'How easily it plays, judged by somebody who plays.',
        title: 'How it plays',
        attribute: { name: 'playability', label: 'How it plays' },
        rows: [
          'Neck | 90 | Slim, and rounded at the edges',
          'Strings press down easily | 80 | Low, without buzzing',
          'Stays in tune | 85 | A quarter tone after an evening',
          'Loud enough for a group | 60 | Use a microphone with drums',
        ],
        verdicts: [
          'Needs a strong hand',
          'Plays well with practice',
          'Plays almost by itself',
        ],
      }),
      'set-up-service': plans({
        doc: 'What a workshop does before it is sent.',
        title: 'Have it set up',
        per: 'once',
        choose: 'Take this service',
        path: 'kits/instruments',
        rows: [
          'As it is | 0 | You do it yourself. | Cleaned',
          'New strings | 35 | You want to play tonight. | Cleaned; New strings; Tuned',
          'The full service | 95 | It should feel like new. | Cleaned; New strings; Tuned; Frets polished; Neck adjusted',
        ],
      }),
      'serial-number-lookup': check({
        doc: 'What the number says about when and where it was made.',
        title: 'Read the serial number',
        ask: 'Serial number',
        attribute: { name: 'serials', label: 'Serial numbers' },
        columns: 'name:Number|note:What it says',
        rows: [
          'HS-040917 | Built on 17 September 2004 in the Eastmere workshop.',
          'HS-04 | Every number that starts like this is from 2004.',
        ],
        examples: ['HS-040917'],
        fits: '{answer} is a number of this maker.',
        fails: '{answer} isn’t a number of this maker.',
      }),
      'action-and-strings': facts({
        doc: 'Measured with a ruler, for players who know what they like.',
        title: 'Action and strings',
        attribute: { name: 'set-up', label: 'Set-up' },
        rows: [
          'Action at the 12th fret | 2.2 mm low, 1.7 mm high',
          'Strings | 12 to 53, bronze, new',
          'Scale | 648 mm',
          'Neck relief | 0.2 mm',
          'Nut | 44 mm, bone',
          'Frets | 80 % left',
        ],
        empty: 'The seller hasn’t measured it',
      }),
    }),
  ),
};
